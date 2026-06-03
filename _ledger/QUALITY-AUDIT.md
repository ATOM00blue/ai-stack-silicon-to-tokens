# Knowledge Base Quality Audit — Full Corpus Verdict

**Scope:** The complete "sand → served token" AI hardware→model stack, 14 domains (D01–D14), synthesized from 14 independent domain audits plus a taxonomy review of `TOPIC-MAP.md`.
**Purpose evaluated against:** (a) a source-backed learning corpus, beginner→expert; (b) the tech-tree for an educational simulation game.
**Audit date:** 2026-06-03 · **Corpus last updated:** 2026-05-31

> **⚠️ GROUND-TRUTH CORRECTION (disk-verified 2026-06-03):** The corpus actually contains
> **104 built `_topic.md` topics across 15 domains (D01–D15)** — not 86 — plus **6 unbuilt
> stub folders** (D04.09–12, D05.06–07) and a richer **`TOPIC-MAP-PHASE2.md`** (152-leaf plan).
> The synthesis body below was partly written against a stale `TOPIC-MAP.md`/overviews and
> therefore **overstated several gaps** — GRPO/RLVR, advanced packaging, CXL, and non-GPU
> accelerators are all PRESENT (see the Critic Addendum, which is the corrected view). The
> single biggest *true* content gap is **non-transformer architectures (SSM/Mamba/hybrids)**,
> which is absent even from the Phase-2 plan.

---

## Executive Summary

This is a genuinely strong, unusually ambitious corpus — well above what is freely available anywhere as a single integrated map of the AI stack from semiconductor physics to served tokens. Across 14 domains it delivers **real beginner→expert progression** (explicit tiers that actually escalate to graduate-level equations), **disciplined per-claim inline citations** backed by `_sources.md` provenance files that honestly log fetch failures and gaps, and **dense, mostly-correct quantitative grounding** (real device constants, real model configs, real systems numbers, named equations). Several domains reach research-grade quality: the compute, training, serving, and memory-systems clusters are frequently at or near the public state of the art.

The corpus's weaknesses are consistent and fixable, and they cluster into four themes:

1. **Stale top-level overviews.** Multiple domain `00-overview.md` files describe only a subset of the topics that actually exist beneath them (D01, D02, D03, D04, D05 all flagged). A reader using the overview as a map is repeatedly misled about coverage. `TOPIC-MAP.md` itself is stale — it lists far fewer topics than the corpus actually contains.
2. **A ~12–18 month currency lag at the frontier.** The hardware/lithography/networking/post-training frontier is roughly one cycle behind 2025–2026 reality (volume GAA at TSMC N2 / Intel 18A, production High-NA EUV, 800V DC power, Ultra Ethernet 1.0, HBM4 final spec, GRPO/RLVR reasoning RL, FP4/NVFP4 pretraining, custom inference ASICs).
3. **Cross-cutting topics that have no first-class home.** Advanced packaging / chiplets / hybrid bonding, HBM-as-a-technology, liquid cooling at the chip level, and the FEOL gate-stack (high-k/metal-gate) are *name-dropped everywhere but taught nowhere* — even though they are the defining AI-hardware bottlenecks.
4. **Reconcilable internal inconsistencies.** The same physical quantity is given different values across sibling docs (HBM per-stack capacity, NVLink generation numbering, NVL72 memory, DRAM refresh/latency, PUE, FM-200 GWP, water-vs-air heat-capacity ratio). None are disqualifying; all are checkable and fixable.

**Net grade: A−.** Trustworthy and excellent on what is present; not yet a complete, fully-current map of the industry it advertises.

---

## Overall Scores (weighted by domain importance)

Weights emphasize the domains most central to an AI hardware→model stack (compute, memory/packaging, training, serving, networking) while still counting the supporting physical layers (energy, cooling, facility, fab, physics).

| Dimension | Score (0–100) |
|---|---|
| **Coverage** | 83 |
| **Depth** | 86 |
| **Accuracy** | 87 |
| **Currency** | 84 |
| **Overall grade** | **A−** |

### Per-domain scores

| Domain | Coverage | Depth | Accuracy | Currency | Grade |
|---|---:|---:|---:|---:|:--:|
| D01 Physics & Materials | 85 | 86 | 88 | 68 | A− |
| D02 Chip Fabrication | 84 | 86 | 88 | 90 | A− |
| D03 Packaging & Memory | 88 | 86 | 82 | 79 | B+ |
| D04 The Compute Chip | 82 | 86 | 88 | 80 | B+ |
| D05 Server / Node | 78 | 85 | 88 | 68 | B+ |
| D06 Rack / Cluster / Network | 88 | 86 | 87 | 85 | A− |
| D07 Power & Energy | 86 | 85 | 88 | 87 | A− |
| D08 Cooling | 86 | 88 | 85 | 80 | A− |
| D09 The Facility | 84 | 85 | 86 | 93 | A− |
| D10 Low-Level Software | 82 | 85 | 86 | 88 | A− |
| D11 Data | 84 | 90 | 88 | 78 | A− |
| D12 Training | 84 | 91 | 90 | 82 | A− |
| D13 Serving / Inference | 88 | 91 | 90 | 93 | A− |
| D14 Industry / Supply / Econ | 72 | 78 | 88 | 90 | B+ |

**Highest-quality domains:** D13 (Serving), D12 (Training), D11 (Data) — research-grade depth and (for D13) excellent currency.
**Most exposed domains:** D14 (narrow scope), D05 (NVIDIA-centric + stale at B200/Hopper), D03 (stale overview + cross-doc numeric conflicts).

---

## Biggest Strengths

- **Genuine, non-cosmetic beginner→expert laddering in nearly every topic** — explicit tiers that actually escalate from intuition/analogy to real equations and research-frontier material (Shockley diode → BTI compact models; KV-cache O(T²) → work-conserving throughput-optimality proofs; loss landscape → ZeRO/FSDP 5D parallelism).
- **Exceptional citation discipline.** Almost every claim carries an inline `[source: ...]` tag mapped to a curated `_sources.md` that grades source quality and transparently logs fetch failures and coverage gaps. This makes the corpus auditable — rare and valuable.
- **High source quality and diversity** — primary papers (Shockley 1949, Attention Is All You Need, ZeRO, PagedAttention, Chinchilla, DPO), standards bodies (JEDEC, IRDS, OCP, ASHRAE, JEDEC), vendor whitepapers, national-lab work, and named industry analysis (SemiAnalysis, Epoch AI), not blog-farm summaries.
- **Dense, mostly-correct quantitative grounding** with named equations and live numbers throughout — independently spot-checked headline specs (B200, Ironwood, TSMC N2/Intel 18A status, Epoch CoWoS/HBM split, NVIDIA FY2026 financials) hold up.
- **Real cross-topic synthesis** — each domain ties physics → systems → economics, threads unifying theses (the "memory wall," "decode is bandwidth-bound," "power-first siting"), and includes honest "cross-topic open questions" that surface genuinely unresolved research problems rather than filler.
- **Standout individual treatments** that exceed typical references: yield modeling (D02.05), computational lithography (D02.08), GH200/NUMA + power delivery (D05), collectives/RDMA (D06.04), water sustainability (D08.05), datacenter security into silicon (D09.04), GEMM/CUTLASS kernels (D10.04), data dedup/mixing (D11.02/04), MoE + fault tolerance (D12.03/07), batching/scheduling + economics (D13.03/09), and GPU TCO/COGS (D14.02).

---

## Top Gaps (prioritized across the whole corpus)

The single most important structural finding: **advanced packaging / chiplets / hybrid bonding has no first-class home anywhere**, despite being the defining AI-hardware scaling vector of 2024–2026 and being name-dropped across D01, D02, D03, D04, and D05. This is the #1 fix.

1. **Advanced packaging & heterogeneous integration as a first-class topic** (D02/D03/D04) — *critical*. CoWoS-S/-L/-R, SoIC, 3D hybrid bonding (Cu-Cu, ~6µm pitch in HVM), TSVs, UCIe 1.1→3.0, the reticle limit forcing multi-die GPUs, CoPoS/panel-level. Currently scattered one-liners; it is the binding constraint on AI accelerators and deserves a dedicated document.
2. **HBM as a technology and as an industry** (D01/D03/D14) — *critical*. HBM stacking/TSV device physics is absent from D01.07; HBM4 (2048-bit, ~2 TB/s, 16-Hi, 12nm base die) numbers conflict across D03 docs; and the SK Hynix/Samsung/Micron DRAM oligopoly + HBM pricing/cyclicality is missing as an economic topic. HBM is ~45% of GPU COGS by the corpus's own figures.
3. **The 2025 reasoning-RL frontier: GRPO / RLVR / verifiable rewards** (D11.06, D12.08) — *critical*. The dominant post-training shift of 2025 (DeepSeek-R1, GRPO, DAPO/GSPO/Dr.GRPO, rule-based/verifiable rewards) is entirely absent; both data and training domains stop at PPO/DPO/RLAIF.
4. **Non-GPU inference accelerators + the ASIC-vs-GPU economics shift** (D04.04, D13, D14) — *critical*. Groq LPU, Cerebras, AWS Inferentia2/Trainium2, Google TPU v6/v7, SambaNova are spec-sheet-thin in D04 and absent from D13's serving/hardware tables, despite custom-ASIC inference shipments projected to outgrow GPU in 2026.
5. **FEOL transistor build & high-k/metal-gate (HKMG) integration** (D02) — *critical*. Thermal oxidation (Deal-Grove), STI, HKMG (HfO₂ + metal gate, gate-first vs gate-last), salicide/MOL, S/D epitaxy — the actual MOSFET build flow — is largely missing; the fab domain jumps from primitives to "transistors get built."
6. **Liquid / immersion / direct-to-chip cooling at the chip & node level** (D01.04, D05, D08) — *critical*. D05 (the node) and D01.04 (power & heat) leave cooling a black box; 700–1000W+ accelerators are liquid-cooled, GB200/Rubin mandate it. D08 covers it well but the 2025–2026 microfluidic / in-silicon (direct-to-silicon) breakthrough is treated as speculative "future."
7. **Data pipeline inside the training domain** (D12) — *important*. A "full training stack" with no tokenization/dedup/data-curation front end. (D11 covers data well, but D12 never connects to it.)
8. **CXL as a memory tier + LPDDR/SOCAMM for AI + GDDR7/PAM signaling** (D03, D05) — *important*. The 2025–2026 memory-disaggregation and capacity-tier story (CXL 2.0/3.0/4.0, Nvidia SOCAMM, GDDR7 PAM3) is missing or reduced to passing mentions.
9. **Modern optimizer & precision frontier** (D12) — *important*. Muon/SOAP/Shampoo (Muon trained Kimi K2) and FP4/NVFP4/MXFP4 native pretraining are absent; AdamW + BF16/FP8 presented as the unqualified standard.
10. **In-network reduction / SHARP** (D06, D10, D12) — *important*. Collectives are covered algorithmically but SHARP (NVSwitch/IB-resident AllReduce, NCCL 2.27) — central to GB200 NVL72 scaling — is name-dropped without mechanism.
11. **Equipment & supply-chain breadth beyond ASML/NVIDIA/TSMC** (D14) — *important*. AMAT/Lam/KLA/TEL (the rest of WFE), OSAT (Amkor/ASE), the foundry cost-curve / cost-per-transistor inflection at 2nm, and EU/Japan/Korea/India industrial policy are missing from the industry domain.
12. **Instruction Set Architecture + I/O/SerDes + switch silicon + in-memory compute** (D04 stubs) — *important*. D04.09–D04.12 are scouted-but-unwritten stubs; a "full compute chip" domain is missing ISA (RISC-V/ARM/x86), SerDes/PAM4, NVSwitch/Tomahawk switch ASICs, and PIM/analog/neuromorphic.
13. **Multimodal / non-text data and serving** (D11, D13) — *important*. The corpus is text-centric: no image-text curation (LAION/DataComp/CLIP-filtering), no VLM/encoder/embedding/reranker serving.

---

## Recency Gaps (where the corpus lags 2025–2026 reality)

- **Leading-edge logic & lithography (D01, D02):** misses TSMC N2 volume GAA (Q4 2025) and Intel 18A RibbonFET in volume; frames GAA frontier at 2022 (Samsung SF3E mining chips). High-NA EUV (0.55 NA, ASML EXE:5000→5200B) presented as upcoming though it is in production at Intel. Backside power (PowerVia) shipping but treated as future.
- **Networking (D05, D06):** Ultra Ethernet UEC 1.0 (June 2025) reduced to one word; UALink, Broadcom Tomahawk 6, Spectrum-X/ConnectX-8 800G absent or buried. NVLink generation numbering is wrong/off-by-one in D06.06 (Blackwell = NVLink 5, Rubin = NVLink 6). OCP Mt Diablo ±400VDC missing.
- **Power & memory (D05, D07):** 48V framed as the frontier; the announced 800V DC datacenter architecture (Rubin/Kyber) is missing. HBM4 listed at ~1.6 TB/s (stale; ~2 TB/s and shipping). GPU power-smoothing / grid-transient mitigation under-treated.
- **Cooling (D08):** the Microsoft+Corintis microfluidic / direct-to-silicon cooling result (Sept 2025) and Rubin per-GPU microchannel cold plates are nearly absent, treated as speculative.
- **Post-training & precision (D11, D12):** GRPO/RLVR/DeepSeek-R1, DAPO/GSPO, FP4/NVFP4 pretraining, Muon/SOAP optimizers, FlashAttention-3/4 mechanics, Nemotron-CC synthetic-rephrasing — all the defining 2025 algorithmic developments — are missing or under-treated.
- **Serving (D13):** mostly current, but misses torch.compile-as-vLLM-V1-default, Wide-EP large-scale MoE serving, and reasoning-model (long-CoT) serving implications.
- **Inference hardware & economics (D04, D13, D14):** the custom-ASIC inference shift and its cost curves are largely absent.
- **Legal & export controls (D11.07, D14.01):** legal docket trails ~6–12 months (misses UMG $3.1B vs Anthropic Jan 2026, NYT summary judgment Apr 2026); export-control narrative stops at early-2025 loosening and misses the Dec-2025 H200-with-25%-fee state, GAIN AI Act, and rule rescissions.
- **Stale embedded statistics:** several 2021–2022 figures (US renewables/solar capacity, generation mix, PUE ~1.80) are years out of date.

---

## Taxonomy Gaps (what the 14-domain map should have but doesn't)

The 14-domain spine is well-conceived and bottom-up correct. The gaps are missing *leaves* and a few missing *cross-cutting branches* — plus a meta-problem: **`TOPIC-MAP.md` is itself stale**, listing far fewer topics than the corpus actually contains (e.g., it shows D02 with 6 topics but ~11 exist; D03 with 3 but 6 exist; D04 with 6 but 8 written + 4 stubs). The map must be regenerated to match the territory before anything else.

Concrete taxonomy additions the map should have:

1. **A dedicated Advanced Packaging / Heterogeneous Integration topic** — currently split across D02/D03/D04 with no owner. Should be a first-class node (logical home: D03, expanded, or a new D03.0x). This is the most important taxonomy gap.
2. **HBM / DRAM as both a device-physics topic (D01/D03) and an industry topic (D14).** Today it exists only as a "bottleneck" line.
3. **FEOL device-build module in D02** — thermal oxidation, STI, HKMG, salicide/MOL, S/D epi — the map jumps from process primitives to finished transistors.
4. **Cooling integration into D05 (node) and D01.04 (power/heat)** — the map silos all cooling in D08, leaving the node and physics layers treating it as a black box.
5. **CXL / memory disaggregation + LPDDR-for-AI tier** — belongs in D03 and/or D05; currently homeless.
6. **D04 stubs must be written:** ISA (D04.09), SerDes/I/O (D04.10), switch silicon (D04.11), in-memory/neuromorphic (D04.12). The map promises a "full compute chip" but four leaves are empty.
7. **In-network compute (SHARP) leaf in D06**, and an inference-serving-runtime awareness in D10.
8. **Multimodal/non-text data leaf in D11** and multimodal/embedding/reranker serving leaf in D13.
9. **A workforce/talent + power-as-primary-constraint + equipment-ecosystem broadening in D14**, plus global (non-US/China) industrial policy.
10. **An evaluation/observability + reliability-at-scale cross-cut** — partially present (D12.09, D13, D09) but not consolidated.

What the taxonomy gets *right*: the bottom-up "assemble upward" ordering, the inclusion of energy/cooling/facility as full domains (rare and valuable for a game), the low-level-software "bridge" between hardware and model, and the cross-cutting D14 industry/economics layer.

---

## Fit for Purpose

### (a) As a learning corpus — YES, with caveats.
This is already an excellent self-study resource — better integrated and more honestly sourced than anything comparable that is freely available. The beginner→expert laddering is real, the citations are auditable, and the depth in the model-software and systems domains is genuinely instructive. A motivated learner can go from zero to credible working knowledge across the entire stack. **Caveats:** fix the stale overviews and `TOPIC-MAP.md` first (a learner navigating by the map will think coverage is thinner than it is, and will miss whole finished topics), reconcile the cross-doc numeric inconsistencies (a learner who sees two different "facts" for HBM capacity or NVLink generations loses trust), and add a "currency: as-of" caveat to the frontier sections that are ~one cycle stale.

### (b) As a game tech-tree — YES, and this is its strongest fit.
The bottom-up dependency structure, the explicit "how topics connect" chains, the per-topic tier ladders, and the rich economic/geopolitical cross-cutting layer are *ideal* tech-tree scaffolding — far richer than a typical game design doc. The dependency DAGs (firmware→drivers→CUDA→libs→orchestration; power→node→NVLink→topology) map directly onto unlock graphs. **The main gap for game purposes is the missing "boss-level" frontier nodes** that make a tech tree exciting: advanced packaging/chiplets, HBM stacking, liquid/microfluidic cooling, 800V power, reasoning-RL, and custom ASICs are exactly the "endgame" techs players will expect, and they are the corpus's weakest spots. Add those frontier nodes and reconcile the numbers, and this is a best-in-class tech-tree foundation.

**Verdict:** Fit for both purposes today; fixing the four consistency/currency/packaging themes moves it from "very good" to "definitive."

---

## Recommendations (ordered by value)

1. **Regenerate `TOPIC-MAP.md` and every stale `00-overview.md`** (D01, D02, D03, D04, D05) to match the topics that actually exist. Highest value, lowest effort — it is currently misrepresenting the corpus's own coverage to both learners and the game.
2. **Write a first-class Advanced Packaging / Heterogeneous Integration topic** (CoWoS variants, SoIC, hybrid bonding, TSV/UCIe, reticle limit, CoPoS) and cross-link it from D01/D02/D03/D04/D05. The single highest-impact content addition.
3. **Add HBM as both a device-physics doc (D01/D03) and an industry doc (D14)**, and **reconcile the conflicting HBM/HBM4 numbers** across D03.01/02/04 to current spec (2048-bit, ~2 TB/s, up to 64 GB/stack, 12nm base die).
4. **Refresh the frontier across hardware domains to 2025–2026:** TSMC N2 / Intel 18A volume GAA, production High-NA EUV, backside power, 800V DC, Ultra Ethernet 1.0/UALink/Tomahawk 6, and fix the D06 NVLink generation table (Blackwell=Gen5, Rubin=Gen6).
5. **Update post-training and precision in D11/D12** with GRPO/RLVR/DeepSeek-R1 (+DAPO/GSPO), Muon/SOAP optimizers, FP4/NVFP4 pretraining, and FlashAttention-3 mechanics; connect D12 to a tokenization/data-curation front end.
6. **Add non-GPU inference accelerators and the ASIC-vs-GPU economics shift** across D04.04, D13, and D14 (Groq, Cerebras, Inferentia/Trainium, TPU v6/v7, SambaNova).
7. **Build out the FEOL gate-stack in D02** (thermal oxidation/Deal-Grove, STI, HKMG, salicide/MOL, S/D epi) and **add chip/node-level liquid + microfluidic cooling** to D01.04/D05/D08.
8. **Fill the D04 stubs** (ISA, SerDes/I/O, switch silicon, in-memory/neuromorphic) and add SHARP/in-network reduction to D06/D10/D12.
9. **Broaden D14** beyond the ASML/NVIDIA/TSMC slice: WFE ecosystem (AMAT/Lam/KLA/TEL), OSAT, foundry cost-curve / 2nm cost-per-transistor inflection, global industrial policy, and the circular-financing/bubble debate; refresh the export-control timeline to the Dec-2025/2026 state.
10. **Add CXL/memory-disaggregation + LPDDR/SOCAMM tier + GDDR7** (D03/D05), and **multimodal data + serving** (D11/D13).
11. **Do a corpus-wide numeric-consistency pass** to reconcile the remaining cross-doc conflicts: NVL72 memory (14 vs 30 TB), DRAM refresh/latency, PUE (~1.5 vs 1.8), FM-200 GWP (3,220 vs 3,500), water-vs-air heat-capacity ratio, FP8 KV format (E4M3 not E5M2), and capex framings ($6.7T vs $8T).
12. **Refresh stale embedded statistics** (renewables/solar capacity, generation mix) and the legal docket (UMG, NYT, GEMA) to current dates.

---

*Bottom line: an A− corpus — trustworthy, deep, and honestly sourced — that is the best integrated map of the AI stack available, held back only by stale navigation, a one-cycle currency lag at the frontier, and a handful of homeless cross-cutting topics. The fixes are well-scoped and high-leverage.*

---

## Critic Addendum (adversarial completeness review · 2026-06-03)

An adversarial pass that (a) spot-checked the report's claimed gaps against the actual corpus, (b) hunted for gaps the audit missed, and (c) stress-tested the grade. **Headline finding: the audit is directionally right about navigation/currency/cross-cutting weaknesses, but several of its "critical" gaps are partly or wholly FALSE — the concept is already written under a domain the auditor did not check — and, more importantly, the audit never accounts for the existence of a written `TOPIC-MAP-PHASE2.md` (152-leaf plan) and a built `D15 Foundations & Theory` domain, which reframes most of its "homeless topic" findings as *planned, partially-built* rather than *absent*.**

### Spurious / overstated findings in the audit (verify before acting)

1. **GRPO / RLVR / DeepSeek-R1 is NOT "entirely absent" (audit gap #3 — FALSE as stated).** `D12-training/D12.08-post-training/_topic.md` contains a full, well-cited **"Expert: Stage 3 — GRPO and RL with Verifiable Rewards (RLVR)"** section: GRPO math (group-relative advantage Â_i=(r_i−mean)/std, G=16), the R1-Zero "aha moment," the full R1 cold-start→GRPO→rejection-sampling→SFT pipeline, RLVR reward design, and a comparison table listing GRPO (2024-25, rule-based, online). DeepSeek-R1 is a primary source (`b11-deepseek-r1-2025.md`). The remaining true gap is narrower: the *named GRPO variants* (DAPO/GSPO/Dr.GRPO) and the *data-side* RLVR view in D11 are thin. The audit massively overstated this from "thin on variants" to "entirely absent."

2. **Advanced packaging is NOT homeless (audit gap #1 / taxonomy #1 — FALSE as stated).** `D03-packaging-memory/D03.01-advanced-packaging/` is a **dedicated, first-class topic** (177 hits for CoWoS/hybrid-bonding/SoIC/UCIe/chiplet/reticle in-folder; SemiAnalysis hybrid-bonding + UCIe-3D-SiP + Nature-2024 chiplet sources). The legitimate residue is *currency and cross-doc numeric reconciliation*, not absence. The "#1 most important structural finding: no first-class home" claim does not survive contact with the directory tree.

3. **CXL is NOT "reduced to passing mentions" (audit gap #8 — overstated).** `D05.03-host-cpu-memory/_topic.md` has a full **"Level 3 — Advanced: CXL — Coherent Memory Expansion"** section: CXL.io/.cache/.memory sub-protocols, a version/bandwidth table (1.1/2.0→3.1, PAM4), 200–500 ns latency, switching/pooling, IDE/AES-GCM, and a KV-cache-overflow benchmark (3.8×/6.5× vs RDMA). LPDDR5X/SOCAMM-style co-packaged memory is also taught here. True residue: GDDR7/PAM3 and CXL 3.0/4.0 *fabric* depth.

4. **Non-GPU accelerators are present (audit gap #4 — overstated).** `D04.04-other-accelerators/_topic.md` carries 29 hits across Groq/LPU, Cerebras/wafer-scale, Inferentia/Trainium, SambaNova, MI300, Gaudi3. The real gap is the *economics shift* (ASIC-vs-GPU cost curves) in D13/D14, not the device coverage in D04.

5. **HKMG/high-k is present, though thin (audit gap #5 — partly true).** High-κ/metal-gate is taught in `D01.02-transistor` (45-nm-node introduction) and threaded through D02.03/D02.04/D02.06. The legitimate, narrower gap is a *consolidated FEOL transistor-build flow* (Deal-Grove oxidation, STI formation, gate-first vs gate-last replacement-gate, salicide/MOL, raised S/D epi as a sequence). Calling it "largely missing" overshoots; "not consolidated into one build-flow doc" is accurate.

### The audit's biggest blind spot: it ignored the Phase-2 plan and D15

The corpus ships **`TOPIC-MAP-PHASE2.md`** — a 152-leaf expansion plan — and has already BUILT `D15 Foundations & Theory` (D15.01 math, D15.02 computer-architecture, D15.03 HPC lineage, D15.04 networking/distributed fundamentals), plus the D01.06–09 / D02.07–11 / D03.04–06 / D04.07–12 / D05.06–07 limbs. The audit mentions none of this and never reconciles its "gap" list against the plan. **This materially changes the verdict for ~8 of its gaps**, which are *already scoped as planned-but-unbuilt leaves*, not oversights:
- SHARP / in-network reduction → planned **D06.09** (NOT built; audit gap #10 is real-as-unbuilt). Confirmed: zero `SHARP` hits in `D06.04-collectives-rdma/_topic.md`.
- Ultra Ethernet / UALink → planned **D06.10** (NOT built).
- Muon/SOAP/Shampoo + FP4/NVFP4 pretraining → planned **D12.11** (NOT built; only passing FP4 hits in D04.05/D13.05, no Muon in any `_topic.md`).
- Multimodal data → planned **D11.08**; VLM/CLIP/ViT training → **D12.14**; multimodal serving + embeddings/rerankers → **D13.11** (none built).
- RAG / vector serving → planned **D13.11**; agents/tool-use/function-calling → **D13.12** (only passing references in D13.08 product layer; no dedicated topic built).
- Security as a domain → planned **D16** (D16.01–03; NOT built — only D09.04 facility-security exists).
- Lab landscape / neoclouds / regulation / open-vs-closed → planned **D14.04–08** (NOT built; explains the D14 narrowness the audit flagged).

An audit that recommends "regenerate TOPIC-MAP.md" (Rec #1) while never noticing a second, richer map already exists in the same directory is itself working from a stale map — the same sin it charges the corpus with.

### Additional gaps the audit MISSED entirely (not in audit, not in Phase-2 plan)

1. **Non-transformer model architectures (SSMs / Mamba / hybrids) — the single biggest content blind spot, and it is NOT even in the Phase-2 plan.** The entire corpus has exactly ONE passing name-drop (`D13.02-kv-cache/_topic.md`: "non-transformer (RWKV, Mamba, RetNet)" as a KV-reduction footnote). No teaching of SSM/selective-scan mechanics, linear/gated attention, or hybrid attention-SSM stacks. Web evidence (June 2026): hybrid Mamba-Transformer is now in *production at scale* — AI21 Jamba (398B/94B-active), Tencent Hunyuan-TurboS (128 layers: 57 Mamba/7 attention/64 FFN), Zyphra Zamba2, IBM Bamba, Mamba-3 (ICLR 2026), and a NeurIPS-2025 gated-attention best paper. For a corpus that brands itself "sand→served token," teaching only the transformer is a real architectural gap. **This should be a new D12 leaf and is more important than several items on the audit's own list.**
2. **Diffusion / generative-media models are planned (D12.16) but the audit never lists them as a current gap** — and *diffusion-LLMs* (text diffusion, e.g. the 2025 wave) aren't even in the plan. The corpus is autoregressive-only in practice.
3. **Embeddings / retrieval / reranking as first-class model artifacts** — no treatment of embedding-model training, contrastive objectives, ANN indexes (HNSW/IVF-PQ), or vector-DB serving. Adjacent to planned D13.11 but the *training* side has no home.
4. **A consolidated reliability/SRE/observability cross-cut.** Pieces exist (D12.07 fault-tolerance, D01.08 SDC/soft-errors, D10.06 orchestration, serving SLOs) but there is no unified treatment of cluster goodput/MFU at fleet scale, SLO/error-budget practice, incident response, or the DCGM→Prometheus→Grafana telemetry pipeline (planned only as D10.09). The audit gestured at this (taxonomy #10) but understated how scattered it is.
5. **FinOps / unit-economics as a discipline** (vs the per-domain cost lines that exist) — reservation vs on-demand vs spot GPU economics, commitment/utilization optimization, multi-cloud cost arbitrage. Partly covered by D13.09 + D14.02 but no dedicated lens.
6. **Power-grid *interconnection-queue* and behind-the-meter dynamics** — the 2025-2026 binding constraint (multi-year interconnection waits, co-located gas, grid-transient/load-ramp mitigation for synchronized GPU draw) is only lightly touched in D07/D09.
7. **Verification of the audit's own numeric claims is incomplete** — the audit asserts many cross-doc conflicts (HBM capacity, NVL72 14-vs-30 TB, PUE 1.5-vs-1.8) but I confirmed only one cleanly: `D06.06-scaleup-scaleout/_topic.md` does mislabel **Rubin NVLink as "Gen 5"** (line 83) while elsewhere calling the 576-GPU domain "5th-gen" (Blackwell) — an internal off-by-one consistent with the audit's claim. The other conflicts are plausible but were asserted, not all shown; a reader should re-verify before mass edits.

### Grade view

**Hold the grade band at A−, but the *reasoning* needs correction, and the per-gap priorities are wrong.** The corpus is genuinely strong and *more complete than the audit gives it credit for* (it understated coverage of GRPO, advanced packaging, CXL, accelerators) — which argues *up*. But the audit also *missed* a structural gap (non-transformer architectures / SSMs / hybrids, absent even from the plan) and a few cross-cuts — which argues *down*. These roughly offset.

- **Coverage:** I'd nudge **up** to ~85 (the auditor undercounted built topics by not checking D15 and the D0x limbs; the corpus has ~86 built leaves with 66 more planned).
- **Currency:** **hold ~84** — the frontier lag is real (NVLink-gen off-by-one confirmed; SSM-hybrid production trend absent), and adding the SSM/hybrid gap pulls currency slightly the other way.
- **Net: A− stands**, but it is an A− whose top-3 "critical gaps" should be **re-ordered**: demote "advanced packaging has no home" and "GRPO entirely absent" (both false/overstated); promote **non-transformer architectures (SSM/Mamba/hybrid)** and **executing the already-written Phase-2 plan** (which retires most of the audit's true gaps in one move) to the top. Highest-leverage action is not "regenerate TOPIC-MAP.md" — it is **reconcile TOPIC-MAP.md with the already-existing TOPIC-MAP-PHASE2.md and the built D15, then build the unbuilt Phase-2 leaves, adding an SSM/hybrid leaf the plan forgot.**
