export const meta = {
  name: 'kb-domain-runner',
  description: 'Gather + map-reduce + verify every topic in one knowledge-base domain (Sonnet, video-enabled)',
  phases: [
    { title: 'Scout', model: 'sonnet' }, { title: 'Fetch', model: 'sonnet' }, { title: 'Map', model: 'sonnet' },
    { title: 'Reduce', model: 'sonnet' }, { title: 'Verify', model: 'sonnet' }, { title: 'Wrap-up', model: 'sonnet' },
  ],
}

// ===== ARGS contract =====
// args = { domainId, domainDir, domainTitle, sourcesPerTopic?, shardCap?, model?,
//          topics: [ { id, title, dir, scope }, ... ] }
const A = (typeof args === 'string' ? JSON.parse(args) : (args || {}))
const DOMAIN_ID = A.domainId || 'D00'
const DOMAIN_DIR = A.domainDir || 'D00-unknown'
const DOMAIN_TITLE = A.domainTitle || DOMAIN_ID
const NSRC = A.sourcesPerTopic || 22
const CAP = A.shardCap || 100000          // raw tokens per shard; keeps Sonnet agents < ~120k
const BIG = 70000                         // a source bigger than this gets its own shard
const M = A.model || 'sonnet'             // agent model (Sonnet 4.6)
const TOPICS = A.topics || []

// Absolute path to the vault root. Set KB_ROOT in args, or edit this for your machine.
const KB = (A.kbRoot) || (typeof process !== 'undefined' && process.env && process.env.KB_ROOT) || '.'
const HELP = KB + '/_tools/yt_transcript.py'

const RULES = `RULES (knowledge-base/README.md):
- Disk is memory: write content to files, return only small manifests, never raw content.
- Stay context-bounded: never load more than ~100k tokens at once.
- Estimate tokens as chars/4 for any file you write.
- Cite sources: every extracted claim names its source file.
- Never invent content; if a fetch fails, record it as a failure.
- If WebSearch/WebFetch are not available, first ToolSearch "select:WebSearch,WebFetch".`

const SCOUT_SCHEMA = { type:'object', required:['sources'], properties:{ sources:{ type:'array', items:{ type:'object', required:['url','title','type'], properties:{ url:{type:'string'}, title:{type:'string'}, type:{type:'string'}, why:{type:'string'}, est_tokens:{type:'number'} } } } } }
const FETCH_SCHEMA = { type:'object', required:['fetched','failures'], properties:{ fetched:{ type:'array', items:{ type:'object', required:['path','title','type','tokens'], properties:{ path:{type:'string'}, url:{type:'string'}, title:{type:'string'}, type:{type:'string'}, tokens:{type:'number'} } } }, failures:{ type:'array', items:{ type:'object', properties:{ url:{type:'string'}, reason:{type:'string'} } } } } }
const MAP_SCHEMA = { type:'object', required:['digest_path','claims','token_estimate'], properties:{ digest_path:{type:'string'}, claims:{type:'number'}, key_points:{type:'array', items:{type:'string'}}, token_estimate:{type:'number'} } }
const REDUCE_SCHEMA = { type:'object', required:['topic_path','sources_path','images_path','summary'], properties:{ topic_path:{type:'string'}, sources_path:{type:'string'}, images_path:{type:'string'}, summary:{type:'string'}, open_questions:{type:'array', items:{type:'string'}}, claim_count:{type:'number'} } }
const VERIFY_SCHEMA = { type:'object', required:['checks'], properties:{ checks:{ type:'array', items:{ type:'object', required:['claim','verdict'], properties:{ claim:{type:'string'}, verdict:{type:'string'}, citation:{type:'string'}, note:{type:'string'} } } }, contradictions:{type:'array', items:{type:'string'}}, overall:{type:'string'} } }
const FINALIZE_SCHEMA = { type:'object', required:['done'], properties:{ done:{type:'boolean'}, wrote:{type:'array', items:{type:'string'}}, note:{type:'string'} } }

function chunk(a,n){ const o=[]; for(let i=0;i<a.length;i+=n) o.push(a.slice(i,i+n)); return o }
function dedupeSources(arr){ const seen=new Set(); return (arr||[]).filter(s=>s&&s.url).filter(s=>{ const k=s.url.split('#')[0]; if(seen.has(k)) return false; seen.add(k); return true }) }
function shardDocs(docs,cap,big){ const shards=docs.filter(d=>(d.tokens||0)>big).map(d=>[d]); let cur=[],ct=0; for(const d of docs.filter(d=>(d.tokens||0)<=big)){ const t=Math.max(1,d.tokens||5000); if(ct+t>cap&&cur.length){ shards.push(cur); cur=[]; ct=0 } cur.push(d); ct+=t } if(cur.length) shards.push(cur); return shards }
function topicDir(t){ return KB+'\\'+DOMAIN_DIR+'\\'+t.dir }

async function runTopic(t){
  const TDIR = topicDir(t), RAW = TDIR+'\\raw', DG = TDIR+'\\digests'
  // SCOUT
  const scout = await agent(
`You are the SCOUT for knowledge-base topic ${t.id} - "${t.title}".
Scope to cover: ${t.scope}
Use WebSearch with several queries from different angles (physics/explainer, university lectures & notes, textbooks/courses, YouTube lectures, foundational papers, quality articles, diagram-rich pages). Find the BEST ${NSRC} sources for understanding this topic beginner -> expert. Favor clarity, authority, visual richness; include a few YouTube lectures (we pull their captions).
Do NOT fetch content. Return a deduplicated source list; set "type" for each (research-paper, lecture-transcript, video-transcript, article, docs, talk-transcript, spec-datasheet).
${RULES}`,
    { phase:'Scout', label:`scout:${t.id}`, model:M, schema: SCOUT_SCHEMA })
  let sources = dedupeSources(scout && scout.sources)
  if(!sources.length) return { id:t.id, title:t.title, error:'no sources' }

  // FETCH (parallel batches; video via the rate-limited yt-dlp helper)
  const batches = chunk(sources,5)
  const fr = (await parallel(batches.map((b,bi)=>()=>agent(
`You are a FETCHER (batch ${bi+1}/${batches.length}) for topic ${t.id} - "${t.title}".
Save each source's useful text under: ${RAW}
Filename: b${bi+1}-<short-slug>.md ; begin each file with a 3-line header: title / url / type.
For EACH source:
- YouTube/video URL: run this command and parse its JSON output -
    python "${HELP}" "<url>" "${RAW}\\b${bi+1}-<slug>.md" "<title>"
  The helper handles YouTube rate-limiting (lock + backoff + cache) internally - do NOT loop or retry it yourself.
  status "ok" => saved (use its returned path & est_tokens). status "no_captions"/"fetch_failed" => record a failure (never invent).
- Paper/article/docs: WebFetch, extract substantive text (drop nav/ads/boilerplate), save to the file.
- Paywalled/empty => record a failure with reason.
Estimate tokens (chars/4) for text you save yourself. Return the manifest; do NOT return file contents.
Sources:
${b.map((s,i)=>`${i+1}. [${s.type}] ${s.title} - ${s.url}`).join('\n')}
${RULES}`,
    { phase:'Fetch', label:`fetch:${t.id}-b${bi+1}`, model:M, schema: FETCH_SCHEMA })))).filter(Boolean)
  const docs = fr.flatMap(r=>r.fetched||[])
  const failures = fr.flatMap(r=>r.failures||[])
  if(!docs.length) return { id:t.id, title:t.title, error:'no docs', failures }

  // SHARD (big sources get their own shard) + MAP
  const shards = shardDocs(docs,CAP,BIG)
  const maps = (await parallel(shards.map((sh,si)=>()=>agent(
`You are a MAP agent for topic ${t.id} - "${t.title}", shard ${si+1}/${shards.length}.
Read ONLY these files:
${sh.map(d=>`- ${d.path}  (${d.title})`).join('\n')}
If a single file exceeds your budget, read it in sections (Read offset) and capture the most important parts, noting what you skipped.
Write a tight DIGEST (aim <=5k tokens) to ${DG}\\shard-${String(si+1).padStart(3,'0')}.md with:
 1) key concepts & mechanisms, crisply; 2) important facts/numbers, EACH with [source: <filename>]; 3) notable diagrams/figures (for the image catalog); 4) beginner->expert notes.
Return digest path, #claims, key points, token estimate.
${RULES}`,
    { phase:'Map', label:`map:${t.id}-s${si+1}`, model:M, schema: MAP_SCHEMA })))).filter(Boolean)
  const digestPaths = maps.map(m=>m.digest_path).filter(Boolean)
  if(!digestPaths.length) return { id:t.id, title:t.title, error:'no digests', failures }

  // REDUCE
  const reduce = await agent(
`You are the REDUCE agent for topic ${t.id} - "${t.title}".
Read these shard digests:
${digestPaths.map(p=>`- ${p}`).join('\n')}
Synthesize (merge duplicates, keep citations) into THREE files:
 1) ${TDIR}\\_topic.md   - clear beginner->expert explainer with inline [source: <file>] citations. The canonical learning doc.
 2) ${TDIR}\\_sources.md - curated list: title, url, type, one-line "good for"; include a "Fetch failures / gaps" section.
 3) ${TDIR}\\_images.md  - cataloged diagrams: description + source url + note (catalog, do NOT scrape).
Return the three paths, a 3-sentence summary, open questions, claim count.
${RULES}`,
    { phase:'Reduce', label:`reduce:${t.id}`, model:M, schema: REDUCE_SCHEMA })

  // VERIFY (two lenses, bounded)
  const lenses=[
    {k:'accuracy',i:'Pick the 5 most load-bearing factual claims in _topic.md. For each, open its cited raw file and confirm support via Grep on the key terms + bounded reads. Mark supported/unsupported/contradicted/uncertain.'},
    {k:'coverage',i:'Compare _topic.md against the digests. Flag concepts present in the digests but missing/garbled in _topic.md, plus any internal contradictions.'},
  ]
  const verify = (await parallel(lenses.map(v=>()=>agent(
`You are a VERIFY agent (${v.k} lens) for topic ${t.id} - "${t.title}".
Topic doc: ${TDIR}\\_topic.md ; Digests: ${DG} ; Raw: ${RAW}
Task: ${v.i}
Stay bounded - do NOT read every raw file fully; use Grep + targeted reads.
Return checks (claim, verdict, citation, note), contradictions, overall.
${RULES}`,
    { phase:'Verify', label:`verify:${t.id}-${v.k}`, model:M, schema: VERIFY_SCHEMA })))).filter(Boolean)

  return {
    id:t.id, title:t.title, docs, failures,
    contradictions: verify.flatMap(v=>v.contradictions||[]),
    topic_doc: reduce && reduce.topic_path,
    summary: reduce && reduce.summary,
    open_questions: (reduce && reduce.open_questions) || [],
  }
}

// ===== run all topics in the domain concurrently =====
if(!TOPICS.length) return { error:'no topics in args', argsType: typeof args, argsKeys: (A && typeof A==='object') ? Object.keys(A) : null, preview: JSON.stringify(args || null).slice(0,300) }
log(`Domain ${DOMAIN_ID} (${DOMAIN_TITLE}): ${TOPICS.length} topics, model=${M}, shardCap=${CAP}`)
const results = (await parallel(TOPICS.map(t=>()=>runTopic(t)))).filter(Boolean)
const ok = results.filter(r=>!r.error)
const failedTopics = results.filter(r=>r.error)
log(`Topics: ${ok.length} ok, ${failedTopics.length} failed`)

// ===== WRAP-UP 1: per-domain ledger fragment (no shared files -> safe under parallel domains) =====
const ledgerData = ok.map(r=>({ id:r.id, docs:r.docs, failures:r.failures, contradictions:r.contradictions }))
const fragment = { domain: DOMAIN_ID, title: DOMAIN_TITLE, topics: ledgerData, failedTopics }
await agent(
`You are the LEDGER FRAGMENT agent for domain ${DOMAIN_ID}. Write exactly ONE file and do NOT touch any shared ledger files (other domains run in parallel and would clobber each other):
  ${KB}\\_ledger\\domains\\${DOMAIN_ID}.json
Write this exact JSON as the file content (pretty-print it):
${JSON.stringify(fragment)}
Return done:true and the file path.
${RULES}`,
  { phase:'Wrap-up', label:`wrapup:fragment:${DOMAIN_ID}`, model:M, schema: FINALIZE_SCHEMA })

// ===== WRAP-UP 2: domain overview + master index =====
const overviewInput = ok.map(r=>({ id:r.id, title:r.title, topic_doc:r.topic_doc, summary:r.summary, open_questions:r.open_questions }))
const wrapOverview = await agent(
`You are the OVERVIEW agent for domain ${DOMAIN_ID} - "${DOMAIN_TITLE}".
Topics completed (id, title, topic_doc path, summary, open_questions):
${JSON.stringify(overviewInput, null, 1)}
Optionally skim each topic_doc, then write ${KB}\\${DOMAIN_DIR}\\00-overview.md: a domain-level synthesis tying the topics together (how they connect; the beginner->expert throughline), with a link + one-paragraph synopsis per topic, and any cross-topic open questions. Do NOT edit MASTER-INDEX.md (the final reconciliation handles it, to avoid races with parallel domains).
Stay bounded (each topic_doc is small). Return done:true and the file written.
${RULES}`,
  { phase:'Wrap-up', label:`wrapup:overview:${DOMAIN_ID}`, model:M, schema: FINALIZE_SCHEMA })

return {
  domain: DOMAIN_ID, title: DOMAIN_TITLE,
  topics_ok: ok.map(r=>r.id),
  topics_failed: failedTopics.map(r=>({ id:r.id, error:r.error })),
  total_docs: ok.reduce((n,r)=>n+(r.docs?r.docs.length:0),0),
  total_failures: ok.reduce((n,r)=>n+(r.failures?r.failures.length:0),0),
  overview: wrapOverview && wrapOverview.wrote,
  summaries: ok.map(r=>({ id:r.id, summary:r.summary })),
}
