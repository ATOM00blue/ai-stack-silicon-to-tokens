<div align="center">

<img src="assets/banner.png" alt="The AI Stack: From Silicon to Served Tokens — sand to a served token" width="100%">

# The AI Stack: From Silicon to Served Tokens

**The complete AI stack explained — semiconductor physics, fabs, GPUs, datacenters, training, and inference, with sources.**

An exhaustive, source-backed **Obsidian vault** that walks the entire stack of how modern AI is physically built and run — from a grain of sand to a served token.

[![License: CC BY 4.0](https://img.shields.io/badge/Content-CC--BY--4.0-blue.svg)](LICENSE)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](_tools/LICENSE)
[![Topics](https://img.shields.io/badge/Topics-110-success.svg)](MASTER-INDEX.md)
[![Domains](https://img.shields.io/badge/Domains-15-informational.svg)](MASTER-INDEX.md)
[![Obsidian](https://img.shields.io/badge/Obsidian-ready-7C3AED.svg)](https://obsidian.md)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

</div>

---

Most explanations of AI pick one layer — the transformer, or the GPU, or the datacenter. **This connects all of them into one navigable map**, bottom-up, so you can trace an unbroken line from the quantum mechanics of a doped silicon crystal all the way up to a token streaming out of an API. **110 topics across 15 domains**, each written **beginner → expert** with inline citations to the sources behind every claim.

👉 **Start at the [Master Index](MASTER-INDEX.md)** — the clickable map of the whole vault.

## What's inside


#### HARDWARE — sand to a cluster

| Domain | Topics | What it covers |
|---|:--:|---|
| **[D01 — Physics & Materials](D01-physics-materials/D01%20%E2%80%94%20Physics%20%26%20Materials.md)** | 9 | Band gaps, doping, the MOSFET, CMOS logic, and the scaling laws (Moore/Dennard/FinFET/GAA). |
| **[D02 — Chip Fabrication](D02-fabrication/D02%20%E2%80%94%20Chip%20Fabrication.md)** | 11 | Sand → wafer, EUV lithography, etch/dep/implant/CMP, what “3nm” means, yield, foundries. |
| **[D03 — Packaging & Memory](D03-packaging-memory/D03%20%E2%80%94%20Packaging%20%26%20Memory.md)** | 6 | Advanced packaging (CoWoS, chiplets, 2.5D/3D), HBM stacking + TSVs, substrates, DRAM/NAND. |
| **[D04 — The Compute Chip](D04-compute-chip/D04%20%E2%80%94%20The%20Compute%20Chip.md)** | 12 | CPU vs GPU vs ASIC, SMs/Tensor Cores, TPU systolic arrays, number formats (FP8/FP4), the bandwidth wall. |
| **[D05 — Server / Node](D05-server-node/D05%20%E2%80%94%20Server%20-%20Node.md)** | 7 | The 8-GPU node, NVLink/NVSwitch scale-up, host CPU+memory, NICs/DPUs, board power delivery. |
| **[D06 — Rack / Cluster / Network](D06-rack-cluster-network/D06%20%E2%80%94%20Rack%20-%20Cluster%20-%20Network.md)** | 6 | Rack-scale (GB200 NVL72), Clos/rail topology, InfiniBand vs Ethernet/RoCE, collectives, optics. |

#### THE BUILDING — power & cooling

| Domain | Topics | What it covers |
|---|:--:|---|
| **[D07 — Power & Energy](D07-power-energy/D07%20%E2%80%94%20Power%20%26%20Energy.md)** | 8 | The grid, electromagnetic induction, steam/gas/nuclear/renewable generation, the datacenter power chain. |
| **[D08 — Cooling](D08-cooling/D08%20%E2%80%94%20Cooling.md)** | 6 | Air → direct-to-chip liquid → immersion, the facility loop, water/sustainability, why AI forced liquid. |
| **[D09 — The Facility](D09-facility/D09%20%E2%80%94%20The%20Facility.md)** | 6 | Facility anatomy, redundancy tiers, fire/structural/BMS, security, site selection, gigawatt campuses. |

#### THE BRIDGE — making silicon usable

| Domain | Topics | What it covers |
|---|:--:|---|
| **[D10 — Low-Level Software](D10-low-level-software/D10%20%E2%80%94%20Low-Level%20Software.md)** | 7 | Firmware/BMC, GPU drivers, CUDA/ROCm, math+comm libs, kernels/compilers, orchestration, storage. |

#### THE MODEL — data to a served token

| Domain | Topics | What it covers |
|---|:--:|---|
| **[D11 — Data](D11-data/D11%20%E2%80%94%20Data.md)** | 7 | Sources, cleaning/dedup/filtering, tokenization, mixing/curriculum, synthetic data, RLHF, licensing. |
| **[D12 — Training](D12-training/D12%20%E2%80%94%20Training.md)** | 9 | The training loop, transformers/attention, MoE, distributed parallelism, scaling laws, post-training. |
| **[D13 — Serving / Inference](D13-serving-inference/D13%20%E2%80%94%20Serving%20-%20Inference.md)** | 9 | Inference engines, KV cache, batching, speculative decoding, quantization, autoscaling, economics. |

#### CROSS-CUTTING — the industry

| Domain | Topics | What it covers |
|---|:--:|---|
| **[D14 — Industry, Supply Chain & Economics](D14-industry-supply-economics/D14%20%E2%80%94%20Industry%2C%20Supply%20Chain%20%26%20Economics.md)** | 3 | The ASML→TSMC→NVIDIA→hyperscaler chain, geopolitics, capex/TCO economics, and the buildout history. |

#### FOUNDATIONS — the theory underneath

| Domain | Topics | What it covers |
|---|:--:|---|
| **[D15 — Foundations & Theory](D15-foundations-theory/D15%20%E2%80%94%20Foundations%20%26%20Theory.md)** | 4 | The math, computer architecture, HPC lineage, and networking fundamentals under the whole stack. |

> The 6 topics marked `draft` (D04.09, D04.10, D04.11, D04.12, D05.06, D05.07) were synthesized from gathered sources with lighter review — see [CONTRIBUTING](CONTRIBUTING.md) to help finish them.

## How to use it

- **As an Obsidian vault (recommended):** clone, then *Open folder as vault* in [Obsidian](https://obsidian.md). Every topic is cross-linked with `[[wikilinks]]`; use the graph view, or open the [Master Index](MASTER-INDEX.md) and follow the links. Each domain has an overview (Map-of-Content) note; each topic links to its **Sources** and **Images** notes and to its neighbours.
- **As a knowledge base for RAG / a vector DB:** every note is plain Markdown with YAML frontmatter (`id`, `domain`, `layer`, `tags`, `status`). Chunk by note and filter on the metadata. Just point your loader at the folder.
- **Just reading on GitHub:** browse the [Master Index](MASTER-INDEX.md) or any domain table above.

## Accuracy & provenance

This corpus was **synthesized from public sources** — articles, papers, lecture & video transcripts, and vendor/standards documentation — by an AI pipeline, then verified. A few things to know:

- **The synthesis is the work.** The explanations here are written in our own words and are the openly-licensed part of this repo. The *facts* belong to no one; we re-express them and **cite** them.
- **Raw sources are linked, not re-hosted.** We deliberately do **not** redistribute verbatim copies of the sources — their original text belongs to their authors. Every topic's **Sources** note lists the title, URL, and type of each source so you can go to the primary material. (See [CONVENTIONS](CONVENTIONS.md).)
- **It's a learning corpus, not a primary reference.** Independent audit grade: **A−**. Verify load-bearing facts against the cited sources. The full audit is in [`_ledger/QUALITY-AUDIT.md`](_ledger/QUALITY-AUDIT.md); cross-source numeric conflicts are logged in [`_ledger/contradictions.md`](_ledger/contradictions.md).
- **Known gaps** (currency lag at the frontier, non-transformer architectures, the 6 draft topics) are tracked in [CONTRIBUTING](CONTRIBUTING.md).

## How it was built

A **map-reduce over the filesystem**: scout → fetch sources → shard → map (one agent per shard) → reduce into a topic explainer → verify claims against sources. No single agent ever held the whole corpus. The orchestration tools and the per-domain source scopes are in [`_tools/`](_tools/); the build ledger (sources, contradictions, quality audit) is in [`_ledger/`](_ledger/).

## License

- **Content** (all `.md` notes): [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE) — use it anywhere, just credit this project.
- **Code** (everything in [`_tools/`](_tools/)): [MIT](_tools/LICENSE).

## Contributing

PRs welcome — finishing draft topics, refreshing frontier currency, adding diagrams, fixing numbers. See [CONTRIBUTING.md](CONTRIBUTING.md). Please **cite and link** sources rather than pasting copyrighted text.
