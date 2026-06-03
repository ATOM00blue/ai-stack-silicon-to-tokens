---
title: "D05 — Server / Node"
domain: D05
type: overview
layer: hardware
topic_count: 7
tags: [ai-stack, server-node, overview, moc]
---

# D05 — Server / Node

> Domain overview & map. This domain covers 7 topics: the AI server "node" as an atomic unit — its GPUs, host CPU, memory, scale-up interconnect, network cards, board power, chassis, and the RAS machinery that keeps it alive in a cluster.

## The thread

A datacenter's compute is delivered one box at a time, and that box — the **node** — is where individual chips become a working system. We start with [[D05.01 The Node]], the anatomy of a complete server: GPUs, CPU, DRAM, NVMe, NICs, and power, plus the DGX/HGX/MGX/EGX product families and the SXM-vs-PCIe form-factor split. Two things make a node more than a bag of parts: how its GPUs talk to each other, and how its CPU feeds them. [[D05.02 NVLink & NVSwitch]] covers the first — the dedicated scale-up fabric that lets 8+ GPUs share tensors at full bandwidth instead of fighting over PCIe — and [[D05.03 Host CPU & Memory]] covers the second: the Grace/EPYC/Xeon host CPUs, the memory hierarchy and "memory wall," HBM, and coherent CPU-GPU links like NVLink-C2C.

From there the node reaches outward and downward. [[D05.04 NICs & DPUs]] is how the node joins a cluster — NICs, RDMA/RoCE, SmartNICs, and DPUs that offload infrastructure work so the GPUs stay busy. [[D05.05 Board Power Delivery]] explains how 12 V (or 48 V) gets converted to the sub-1.5 V the silicon actually drinks, via multiphase buck VRMs. The final two topics are the engineering that makes a node deployable and survivable: [[D05.06 Server Mechanical Design]] (the chassis, rails, airflow, and rack standards that pack kilowatts into a serviceable slot) and [[D05.07 Node RAS & Diagnostics]] (ECC, machine-check logging, GPU health checks, and burn-in that detect and contain the constant hardware failures of a large fleet).

## Topics

- [[D05.01 The Node]] — the anatomy of a complete AI server unit; DGX/HGX/MGX/EGX families and the SXM-vs-PCIe GPU form-factor split.
- [[D05.02 NVLink & NVSwitch]] — NVIDIA's dedicated GPU-to-GPU scale-up fabric: link architecture, bandwidth across generations, and the NVSwitch all-to-all crossbar.
- [[D05.03 Host CPU & Memory]] — the host CPU's role, the memory hierarchy and memory wall, HBM/LPDDR/DDR, and coherent CPU-GPU links (NVLink-C2C, CXL).
- [[D05.04 NICs & DPUs]] — how a node joins the cluster: NICs, RDMA/RoCE, SmartNICs, and DPUs that offload security, storage, and networking from the host.
- [[D05.05 Board Power Delivery]] — VRMs and multiphase synchronous buck converters that step board voltage down to the sub-1.5 V the chips require.
- [[D05.06 Server Mechanical Design]] — the physical box: 19-inch/Open Rack standards, chassis U-budget, rails, airflow architectures, and serviceability.
- [[D05.07 Node RAS & Diagnostics]] — Reliability/Availability/Serviceability: ECC, the Linux RAS stack, GPU health checks (DCGM), predictive failure, and burn-in.

## Connections to other domains

- [[D04.02 GPU Internals]] — the SXM/PCIe GPUs counted inside the node are detailed here at the SM, tensor-core, and HBM level.
- [[D04.01 CPU vs GPU vs ASIC]] — frames why a node pairs a general-purpose host CPU with massively parallel accelerators.
- [[D03.02 HBM & Memory Stacking]] — the HBM that dominates the node's memory bandwidth comes from this packaging domain.
- [[D04.06 On-chip Memory & Bandwidth]] — the on-die side of the memory hierarchy that the node's DRAM and HBM feed.
- [[D06.01 Racks & Rack-Scale]] — nodes are the building blocks that bolt into racks; scale-up at the node becomes scale-out at the rack.
- [[D06.04 Collectives & RDMA]] — the RDMA verbs and collective operations that the node's NICs/DPUs and NVLink fabric carry.
- [[D06.06 Scale-Up vs. Scale-Out]] — NVLink (intra-node scale-up) vs. the network (inter-node scale-out), framed directly against this domain.
- [[D08.02 Direct-to-Chip (DTC) Liquid Cooling]] — the cold plates that replace heatsinks once a node's GPUs cross the air-cooling limit.
- [[D07.07 Datacenter Power Chain]] — the facility power chain feeding the node's PSUs and board-level VRMs.
- [[D10.01 Firmware]] — the BMC/UEFI firmware that boots the node and exposes its RAS telemetry.
