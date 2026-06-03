# The AI Stack — Master Index

> The navigable map of the whole vault. Start anywhere; every link is a note.
> **15 domains · 110 topics** (104 reviewed · 6 draft). Each topic is written **beginner → expert** with inline source citations.

Read top-to-bottom and it tells one story: **how a grain of sand becomes a served token.**

## HARDWARE — from a grain of sand to a cluster
*How a thought becomes silicon and silicon becomes a machine.*

### [[D01 — Physics & Materials|D01 — Physics & Materials]]  ·  9 topics
- [[D01.01 Semiconductors & Silicon]]
- [[D01.02 The Transistor]]
- [[D01.03 Logic from Transistors]]
- [[D01.04 Power & Heat Basics]]
- [[D01.05 Scaling — Moore's Law, Dennard Scaling, FinFET, and GAA]]
- [[D01.06 Compound Wide-Bandgap Semiconductors]]
- [[D01.07 Memory Device Physics]]
- [[D01.08 Reliability Physics]]
- [[D01.09 Photonics Physics]]

### [[D02 — Chip Fabrication|D02 — Chip Fabrication]]  ·  11 topics
- [[D02.01 Sand to Wafer]]
- [[D02.02 Photolithography & EUV Lithography]]
- [[D02.03 Etch - Deposition - Implant - CMP]]
- [[D02.04 Process Nodes — Beginner to Expert Explainer]]
- [[D02.05 Yield, Defects, and Binning]]
- [[D02.06 Foundries & The Industry]]
- [[D02.07 Photomasks & Reticles]]
- [[D02.08 Computational Lithography & Design for Manufacturing (DFM)]]
- [[D02.09 Wafer Fab Equipment]]
- [[D02.10 Semiconductor Fabrication Materials & Chemicals]]
- [[D02.11 Semiconductor Fab Facility]]

### [[D03 — Packaging & Memory|D03 — Packaging & Memory]]  ·  6 topics
- [[D03.01 Advanced Packaging]]
- [[D03.02 HBM & Memory Stacking]]
- [[D03.03 Substrates & Interposers]]
- [[D03.04 DRAM Technology]]
- [[D03.05 NAND Flash & SSD]]
- [[D03.06 OSAT & Semiconductor Test]]

### [[D04 — The Compute Chip|D04 — The Compute Chip]]  ·  12 topics
- [[D04.01 CPU vs GPU vs ASIC]]
- [[D04.02 GPU Internals]]
- [[D04.03 TPU Internals]]
- [[D04.04 Other Accelerators]]
- [[D04.05 Number Formats & Precision]]
- [[D04.06 On-chip Memory & Bandwidth]]
- [[D04.07 Chip Design & EDA]]
- [[D04.08 CPU Microarchitecture]]
- [[D04.09 Instruction Set Architectures]]  `draft`
- [[D04.10 SerDes & Chip I-O]]  `draft`
- [[D04.11 Switch Silicon]]  `draft`
- [[D04.12 In-Memory & Neuromorphic Computing]]  `draft`

### [[D05 — Server - Node|D05 — Server / Node]]  ·  7 topics
- [[D05.01 The Node]]
- [[D05.02 NVLink & NVSwitch]]
- [[D05.03 Host CPU & Memory]]
- [[D05.04 NICs & DPUs]]
- [[D05.05 Board Power Delivery]]
- [[D05.06 Server Mechanical Design]]  `draft`
- [[D05.07 Node RAS & Diagnostics]]  `draft`

### [[D06 — Rack - Cluster - Network|D06 — Rack / Cluster / Network]]  ·  6 topics
- [[D06.01 Racks & Rack-Scale]]
- [[D06.02 Network Topology]]
- [[D06.03 InfiniBand vs Ethernet - RoCE]]
- [[D06.04 Collectives & RDMA]]
- [[D06.05 Optical Interconnect]]
- [[D06.06 Scale-Up vs. Scale-Out]]

## THE BUILDING — powering and cooling the machine
*The grid, generation, the power chain, and the heat problem that forced liquid cooling.*

### [[D07 — Power & Energy|D07 — Power & Energy]]  ·  8 topics
- [[D07.01 The Grid]]
- [[D07.02 Electromagnetic Induction]]
- [[D07.03 Steam Turbines]]
- [[D07.04 Gas Turbines]]
- [[D07.05 Nuclear & SMRs]]
- [[D07.06 Renewables & Energy Storage]]
- [[D07.07 Datacenter Power Chain]]
- [[D07.08 Backup Power & Efficiency]]

### [[D08 — Cooling|D08 — Cooling]]  ·  6 topics
- [[D08.01 Air Cooling]]
- [[D08.02 Direct-to-Chip (DTC) Liquid Cooling]]
- [[D08.03 Immersion Cooling]]
- [[D08.04 Facility Loop]]
- [[D08.05 Water Sustainability]]
- [[D08.06 Why Liquid Cooling]]

### [[D09 — The Facility|D09 — The Facility]]  ·  6 topics
- [[D09.01 Datacenter Anatomy]]
- [[D09.02 Redundancy Tiers]]
- [[D09.03 Fire Protection, Structural Engineering & BMS - DCIM]]
- [[D09.04 Data Center Security]]
- [[D09.05 Data Center Site Selection]]
- [[D09.06 Hyperscale & Modular Data Centers]]

## THE BRIDGE — making raw silicon usable
*Firmware to Kubernetes: the stack that turns transistors into usable FLOPs.*

### [[D10 — Low-Level Software|D10 — Low-Level Software]]  ·  7 topics
- [[D10.01 Firmware]]
- [[D10.02 GPU Drivers]]
- [[D10.03 CUDA & ROCm]]
- [[D10.04 Math & Communication Libraries]]
- [[D10.05 GPU Kernels & Compilers]]
- [[D10.06 OS Containers & Orchestration]]
- [[D10.07 Storage & Checkpointing]]

## THE MODEL — from data to a served answer
*Curated data becomes a trained model that is served to users at a profit or a loss.*

### [[D11 — Data|D11 — Data]]  ·  7 topics
- [[D11.01 LLM Training Data Sources & Curation]]
- [[D11.02 Data Cleaning, Deduplication & Filtering]]
- [[D11.03 Tokenization]]
- [[D11.04 Data Mixing & Curriculum Learning]]
- [[D11.05 Synthetic Data for LLMs]]
- [[D11.06 Labeling & RLHF Data]]
- [[D11.07 Legal & Licensing for AI Training Data]]

### [[D12 — Training|D12 — Training]]  ·  9 topics
- [[D12.01 Training Loop]]
- [[D12.02 Transformer & Attention]]
- [[D12.03 Mixture of Experts (MoE)]]
- [[D12.04 Distributed Parallelism]]
- [[D12.05 Distributed Training Frameworks]]
- [[D12.06 Scaling Laws]]
- [[D12.07 Fault Tolerance]]
- [[D12.08 Post-Training]]
- [[D12.09 LLM Evaluation & Benchmarking]]

### [[D13 — Serving - Inference|D13 — Serving / Inference]]  ·  9 topics
- [[D13.01 Inference Engines]]
- [[D13.02 KV Cache]]
- [[D13.03 Batching & Scheduling for LLM Inference]]
- [[D13.04 Speculative Decoding]]
- [[D13.05 Quantization for Inference]]
- [[D13.06 Latency & Throughput in LLM Inference]]
- [[D13.07 Autoscaling & Multi-Region Inference]]
- [[D13.08 API Product Layer]]
- [[D13.09 Inference Economics]]

## CROSS-CUTTING — the industry that builds it all
*The ASML→TSMC→NVIDIA→hyperscaler chain, the economics, and the history.*

### [[D14 — Industry, Supply Chain & Economics|D14 — Industry, Supply Chain & Economics]]  ·  3 topics
- [[D14.01 Supply Chain Geopolitics]]
- [[D14.02 AI Infrastructure Economics]]
- [[D14.03 History & Players]]

## FOUNDATIONS — the theory under everything
*The math, computer architecture, HPC lineage, and networking fundamentals the whole stack rests on.*

### [[D15 — Foundations & Theory|D15 — Foundations & Theory]]  ·  4 topics
- [[D15.01 Mathematical Foundations for Deep Learning]]
- [[D15.02 Computer Architecture]]
- [[D15.03 HPC Lineage]]
- [[D15.04 Networking & Distributed Fundamentals]]

## The throughline (one sentence)

Doped silicon switches (**D01**) are patterned by EUV into chips (**D02**), stacked with HBM and packaged (**D03**) into GPUs/TPUs (**D04**), mounted on nodes (**D05**) and wired into clusters (**D06**); those clusters are fed by the grid and on-site generation (**D07**), kept alive by liquid cooling (**D08**) inside hardened gigawatt facilities (**D09**); a firmware-to-Kubernetes software stack (**D10**) turns the silicon into usable FLOPs that consume curated data (**D11**) to train models (**D12**) which are then served to users at a profit-or-loss (**D13**) — all gated by a fragile global supply chain and trillion-dollar economics (**D14**), resting on decades of math, architecture, HPC and networking theory (**D15**).

## How to use this vault

- **Obsidian:** open this folder as a vault. Use the graph view, or start here and follow `[[links]]`. Each domain has an overview (Map-of-Content) note; each topic links to its **Sources** and **Images** notes and to its neighbours.
- **Vector DB / RAG:** every note is plain markdown with YAML frontmatter (`id`, `domain`, `layer`, `tags`, `status`). Chunk by note; filter by `domain`/`layer`/`tags`.
- **Citations:** inline `[source: <file>]` markers name the source a fact came from; see [[CONVENTIONS]] for how sources work and why the raw copies are not redistributed.
- **Drafts:** the 6 `draft` topics were synthesized from gathered sources with lighter review — see [[CONTRIBUTING]] to help finish them.
