# Contributing

Thanks for helping build the most complete open map of the AI stack. All contributions are released under the repo's licenses (content CC BY 4.0, code MIT).

## Ways to help (highest-value first)

### 1. Finish the 6 draft topics
These have their sources gathered but need a full beginner→expert write-up:

- `D04.09` **Instruction Set Architectures** — sources are gathered in its folder; it needs the explainer written.
- `D04.10` **SerDes & Chip I-O** — sources are gathered in its folder; it needs the explainer written.
- `D04.11` **Switch Silicon** — sources are gathered in its folder; it needs the explainer written.
- `D04.12` **In-Memory & Neuromorphic Computing** — sources are gathered in its folder; it needs the explainer written.
- `D05.06` **Server Mechanical Design** — sources are gathered in its folder; it needs the explainer written.
- `D05.07` **Node RAS & Diagnostics** — sources are gathered in its folder; it needs the explainer written.

### 2. Close the known content gaps
- **Non-transformer architectures** — SSMs / Mamba / hybrids have no first-class topic yet (the single biggest missing piece).
- **Frontier currency (~12–18 mo lag).** Refresh: volume GAA at TSMC N2 / Intel 18A, production High-NA EUV, 800V DC power, Ultra Ethernet, HBM4 final spec, reasoning-RL variants (GRPO/RLVR), FP4/NVFP4 pretraining, custom inference ASICs.

### 3. Fix and verify
- Reconcile the cross-source numeric conflicts logged in [`_ledger/contradictions.md`](_ledger/contradictions.md).
- Add or correct diagrams in any topic's **Images** note (link them, don't re-host).

## House style for a topic note

- Filename: `<id> <Title>.md` (e.g. `D04.02 GPU Internals.md`). Add a sibling `… — Sources.md` and `… — Images.md`.
- Structure, beginner → expert:
  - `# <Title>`
  - a short blockquote header
  - `## 0. The one-sentence idea`
  - `## 1. Tier 0 — Intuition` → `## 2. Tier 1 …` → `## 3. Tier 2 …` → expert tier
  - `## Key numbers` table where useful
- **Every non-trivial claim ends with an inline `[source: <file>]`** marker, and that file is listed (title + URL + type) in the topic's **Sources** note.
- Add YAML frontmatter (`title, id, domain, layer, type, status, tags`) — match the existing notes.

## The one rule on sources

Re-express facts in your own words and **cite + link** the source. **Do not paste verbatim copyrighted text** into the vault. See [CONVENTIONS.md](CONVENTIONS.md).

## Workflow

1. Fork & branch.
2. Add/edit notes (test that `[[wikilinks]]` resolve in Obsidian).
3. Open a PR describing what you added and your sources.
