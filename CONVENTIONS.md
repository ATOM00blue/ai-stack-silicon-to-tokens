# Conventions

How this vault is structured and how to read its citations.

## Note types (per topic folder `D<dd>.<tt>-slug/`)

- **`<id> <Title>.md`** — the topic explainer, written beginner → expert in tiers
  (Tier 0 intuition → Tier 3 expert). This is the main note.
- **`<id> <Title> — Sources.md`** — the curated bibliography: every source with its title,
  URL, type, and what it is good for.
- **`<id> <Title> — Images.md`** — a catalog of useful diagrams (URL + description + license),
  referenced by link, never re-hosted.
- Each domain folder has one **overview** note (`D<dd> — <Domain>.md`) — a Map-of-Content that
  links every topic in the domain and connects to related topics elsewhere.

## Frontmatter

Every note carries YAML frontmatter for Obsidian/Dataview and vector-DB filtering:
`id`, `domain`, `domain_name`, `layer` (hardware / facility / software / model / economics /
foundations), `type`, `status` (`reviewed` | `draft`), `tags`, `aliases`.

## Citations — and why raw sources are not in this repo

Inside a topic note, factual claims end with an inline marker like `[source: b4-veritasium-how-transistor-works.md]`.
That names the specific source the fact came from. The **full title and URL** for every such
file is in that topic's **Sources** note.

This corpus was **synthesized from public sources** (articles, papers, lecture/video transcripts,
docs). The synthesis — the explanations in our own words — is the original, openly-licensed work
in this repo. We deliberately **do not redistribute the raw fetched copies** of those sources:
the facts are free to re-express, but the original authors' exact text is theirs. Instead we
**cite and link** every source so you can go to the primary material. (See the README's
"Accuracy & provenance" section.)

## Status & accuracy

- `reviewed` topics went through the full gather → synthesize → verify pipeline.
- `draft` topics were synthesized from gathered sources with lighter review.
- Cross-source numeric conflicts found during verification are logged in
  `_ledger/contradictions.md`; the overall quality audit is in `_ledger/QUALITY-AUDIT.md`.
- This is a learning corpus, not a primary reference. Verify load-bearing facts against the
  cited sources.
