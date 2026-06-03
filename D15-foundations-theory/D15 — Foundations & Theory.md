---
title: "D15 — Foundations & Theory"
domain: D15
type: overview
layer: foundations
topic_count: 4
tags: [ai-stack, foundations-theory, overview, moc]
---

# D15 — Foundations & Theory

> Domain overview & map. This domain covers 4 topics: the conceptual bedrock — linear algebra & calculus, how a computer actually computes, the supercomputing lineage AI inherited, and the networking/distributed-systems laws that govern clusters.

## The thread

This domain is the "first principles" layer that every other domain quietly assumes. It starts with the **mathematics** (D15.01) that defines what a neural network *is*: vectors, matrices, matrix multiplication, derivatives, the chain rule, and backpropagation — the machinery that turns a pile of weights into a trainable model. It then drops to the **machine** (D15.02): the von Neumann architecture, the fetch-decode-execute cycle, how numbers are stored (two's complement, IEEE 754), and the memory hierarchy that explains why bandwidth — not raw FLOPS — so often decides performance.

From the single machine the thread widens to **many machines working together**. The **HPC lineage** (D15.03) traces the 76-year arc from ENIAC through Cray vector machines, massively parallel processors, and Beowulf commodity clusters to exascale — the direct ancestry of today's GPU superclusters and the MPI/collectives programming model they reuse. Finally, the **networking & distributed fundamentals** (D15.04) supply the hard laws of that world: bandwidth vs. throughput, the bandwidth-delay product, the eight fallacies of distributed computing, CAP, consensus, and the unavoidable "unknown state" of a network call. Read top to bottom, the four topics build from "what is a tensor" to "why a 100,000-GPU training run is fundamentally a distributed-systems problem."

## Topics

- [[D15.01 Mathematical Foundations for Deep Learning]] — linear algebra (vectors/matrices/tensors, matmul, norms, SVD/eigendecomposition), calculus (derivatives, the Jacobian, three chain rules), information theory (entropy, cross-entropy loss), and backpropagation as dynamic programming on the chain rule.
- [[D15.02 Computer Architecture]] — the von Neumann/stored-program model, buses, the fetch-decode-execute cycle, number representation (two's complement, IEEE 754 floating point), the memory hierarchy (registers→cache→DRAM→disk), and parallelism laws (Amdahl/Gustafson, Flynn's taxonomy).
- [[D15.03 HPC Lineage]] — the history and architecture of supercomputing: FLOPS and the TOP500/LINPACK benchmark, vector processors (Cray), massively parallel processing, Beowulf commodity clusters, MPI, and the convergence of HPC with AI.
- [[D15.04 Networking & Distributed Fundamentals]] — bandwidth vs. throughput vs. goodput, the bandwidth-delay product and TCP window scaling, the eight fallacies of distributed computing, the CAP theorem, and consensus (Paxos/Raft, FLP impossibility).

## Connections to other domains

- [[D04.05 Number Formats & Precision]] — extends D15.02's two's-complement and IEEE 754 fundamentals into the FP16/BF16/FP8 formats that AI accelerators actually use.
- [[D04.06 On-chip Memory & Bandwidth]] — the AI-chip embodiment of D15.02's memory hierarchy: SRAM, register files, and the bandwidth wall that dominates accelerator design.
- [[D04.08 CPU Microarchitecture]] — turns D15.02's fetch-decode-execute cycle into real pipelines, out-of-order execution, and branch prediction.
- [[D12.01 Training Loop]] — applies D15.01's backpropagation and gradient math as the concrete forward/backward/optimizer loop that trains models.
- [[D12.02 Transformer & Attention]] — built directly on the matrix multiplication, softmax, and matrix-calculus foundations laid out in D15.01.
- [[D12.04 Distributed Parallelism]] — the modern realization of D15.03's MPI/HPC lineage and D15.04's network laws, splitting models across thousands of GPUs.
- [[D06.04 Collectives & RDMA]] — the all-reduce/all-gather collectives and RDMA transport that descend straight from the MPI message-passing model in D15.03.
- [[D12.07 Fault Tolerance]] — confronts D15.04's "unknown state," consensus, and failure assumptions at the scale of a real training cluster.

<!-- cross_links: 8 -->
