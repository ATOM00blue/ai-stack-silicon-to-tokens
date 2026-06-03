---
title: "D04 — The Compute Chip"
domain: D04
type: overview
layer: hardware
topic_count: 12
tags: [ai-stack, compute-chip, overview, moc]
---

# D04 — The Compute Chip

> Domain overview & map. This domain covers 12 topics: the architectures, math, memory, and design tooling of the chips that actually run AI — CPUs, GPUs, TPUs, and the long tail of accelerators, plus the number formats, on-chip memory, I/O, and EDA flow that define their performance.

## The thread

This domain answers one question: once you can fabricate transistors (D01–D03), what do you build out of them to compute AI, and why does one design beat another? It opens with the great architectural divide — [[D04.01 CPU vs GPU vs ASIC]] — establishing the spectrum from general-purpose latency machines to fixed-function throughput engines, and the SIMT/systolic ideas everything else refines. From there it zooms into the two dominant designs: [[D04.02 GPU Internals]] (warps, SMs, tensor cores, memory hierarchy) and [[D04.03 TPU Internals]] (the systolic matrix-multiply ASIC), then surveys the explosion of alternatives in [[D04.04 Other Accelerators]] (IPU, RDU, LPU, wafer-scale) that all chase the same enemy — the memory wall.

That enemy motivates the next layer. [[D04.05 Number Formats & Precision]] shows how shrinking each number (FP32 → BF16 → FP8) buys both compute and bandwidth, while [[D04.06 On-chip Memory & Bandwidth]] formalizes the roofline model, arithmetic intensity, SRAM-vs-HBM, and why most AI work is memory-bound. The remaining six topics ground the abstractions in real engineering: [[D04.07 Chip Design & EDA]] is how any of these chips get built (RTL-to-GDSII); [[D04.08 CPU Microarchitecture]] and [[D04.09 Instruction Set Architectures]] explain the host-processor side (pipelines, OoO, caches, RISC vs CISC); and [[D04.10 SerDes & Chip I-O]], [[D04.11 Switch Silicon]], and [[D04.12 In-Memory & Neuromorphic Computing]] cover how chips talk to the outside world and the post-von-Neumann architectures that try to abolish the memory wall entirely. Read roughly in order: the early topics define the vocabulary the later ones assume.

## Topics

- [[D04.01 CPU vs GPU vs ASIC]] — the architectural spectrum: fetch-decode-execute CPUs, SIMT GPUs, and fixed-function ASICs, framed by the von Neumann bottleneck and Flynn's taxonomy.
- [[D04.02 GPU Internals]] — how a GPU actually works inside: warps, streaming multiprocessors, tensor cores, latency hiding, and the register→shared→L2→HBM memory hierarchy.
- [[D04.03 TPU Internals]] — Google's tensor ASIC built around a systolic matrix-multiply unit, weight-stationary dataflow, software-managed SRAM, and BF16.
- [[D04.04 Other Accelerators]] — the non-GPU landscape (Graphcore IPU, SambaNova RDU, Groq LPU, Cerebras WSE, Trainium, Gaudi) and the memory-wall logic that justifies each.
- [[D04.05 Number Formats & Precision]] — IEEE 754, FP32/FP16/BF16/FP8/INT8, mixed-precision training, and why fewer bits means more speed and bandwidth.
- [[D04.06 On-chip Memory & Bandwidth]] — the memory wall quantified: hierarchy, SRAM vs DRAM, caches/AMAT, the roofline model, HBM, and IO-aware algorithms like FlashAttention.
- [[D04.07 Chip Design & EDA]] — the RTL-to-GDSII flow and the Synopsys/Cadence/Siemens EDA tools that turn billions of transistors into a manufacturable mask.
- [[D04.08 CPU Microarchitecture]] — how a CPU goes fast: pipelining, superscalar issue, out-of-order execution, branch prediction, and the cache hierarchy.
- [[D04.09 Instruction Set Architectures]] — the hardware/software contract: RISC vs CISC, x86 vs ARM vs RISC-V, registers, addressing modes, and the open-vs-closed ISA debate.
- [[D04.10 SerDes & Chip I-O]] — serializer/deserializer links that move data off-chip: PHY anatomy, clock recovery, NRZ vs PAM4, equalization, and the standards behind PCIe/Ethernet/NVLink.
- [[D04.11 Switch Silicon]] — the forwarding ASICs (Broadcom Tomahawk/Jericho et al.) that route packets at line rate and sit on the critical path of GPU-cluster collectives.
- [[D04.12 In-Memory & Neuromorphic Computing]] — post-von-Neumann architectures: analog crossbar compute-in-memory and brain-inspired spiking chips that fuse memory with compute.

## Connections to other domains

- [[D01.03 Logic from Transistors]] — the gate-level foundation every chip in this domain is assembled from; D04 is what you build once you can make logic.
- [[D01.05 Scaling — Moore's Law, Dennard Scaling, FinFET, and GAA]] — the device scaling that supplies the transistor budget GPUs, TPUs, and switch silicon spend.
- [[D02.04 Process Nodes — Beginner to Expert Explainer]] — the fab nodes (5nm, 3nm) that the EDA flow targets and that gate switch-silicon bandwidth generations.
- [[D03.02 HBM & Memory Stacking]] — the off-chip HBM that the roofline model and the memory wall in D04.06 revolve around.
- [[D03.01 Advanced Packaging]] — chiplet/interposer packaging that joins compute dies, HBM stacks, and multi-die switch silicon.
- [[D05.02 NVLink & NVSwitch]] — chip-to-chip links, built on the SerDes of D04.10, that fuse many GPUs into one node.
- [[D10.05 GPU Kernels & Compilers]] — the software that maps math onto the SMs, tensor cores, and memory hierarchy described here.
- [[D15.02 Computer Architecture]] — the foundational theory (von Neumann model, ISA, pipelining, caches) that D04.08 and D04.09 specialize.
- [[D13.02 KV Cache]] — a concrete consumer of the bandwidth and precision tradeoffs in D04.05 and D04.06 during LLM inference.
