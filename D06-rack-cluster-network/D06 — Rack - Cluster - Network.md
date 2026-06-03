---
title: "D06 — Rack / Cluster / Network"
domain: D06
type: overview
layer: hardware
topic_count: 6
tags: [ai-stack, rack-cluster-network, overview, moc]
---

# D06 — Rack / Cluster / Network

> Domain overview & map. This domain covers 6 topics: how individual servers are racked, wired into cluster-scale fabrics, and made to communicate fast enough to train and serve frontier AI models.

## The thread

This domain is the step up from a single server to a working AI supercomputer. It starts with the physical container — the **rack** — and the brutal power-density curve that pushed racks from a few kW into the 100+ kW rack-scale "computer-as-a-rack" era (GB200 NVL72). Once you have many racks you must wire them together, so the next layer is **network topology**: the Clos / fat-tree / leaf-spine math (plus dragonfly and rail-optimized variants) that lets tens of thousands of GPUs talk with predictable, near-non-blocking bisection bandwidth. With a topology chosen you need a transport that moves bytes between GPUs with near-zero CPU overhead — that is the **InfiniBand vs Ethernet / RoCE** decision and the lossless-fabric mechanics (credit flow control, PFC, ECN, DCQCN, Ultra Ethernet) that make it work.

On top of the raw transport sits the contract every distributed model relies on: **collectives & RDMA** (AllReduce, AllGather, ReduceScatter, All-to-All and the NCCL kernels that implement them), where networking meets the training loop. Because copper runs out of reach long before a cluster runs out of GPUs, **optical interconnect** explains the transceivers, PAM4 modulation, reach tiers, and co-packaged optics that carry signals across the building at 400G/800G/1.6T. Finally, **scale-up vs. scale-out** ties the domain together: the two-tier hierarchy of fast in-rack fabric (NVLink) plus farther-reaching inter-rack fabric (IB/Ethernet), why both layers are mandatory, and which parallelism strategy maps to each.

## Topics

- [[D06.01 Racks & Rack-Scale]] — 19-inch/OCP rack standards, rack units, 48V busbars, and the ~70x power-density climb that turned the rack (not the server) into the atom of AI compute.
- [[D06.02 Network Topology]] — Clos networks, fat-tree, leaf-spine, dragonfly, and rail-optimized fabrics; bisection bandwidth, oversubscription, and how they scale to tens of thousands of hosts.
- [[D06.03 InfiniBand vs Ethernet - RoCE]] — competing lossless RDMA fabrics: InfiniBand's credit-based flow control vs Ethernet/RoCE with PFC + ECN + DCQCN, plus next-gen Ultra Ethernet.
- [[D06.04 Collectives & RDMA]] — the collective taxonomy (AllReduce, AllGather, ReduceScatter, All-to-All), ring/tree algorithms, and NCCL/RDMA as the bridge from network to training.
- [[D06.05 Optical Interconnect]] — optical transceivers, form factors, PAM4 modulation, reach tiers, and co-packaged optics (CPO) / silicon photonics for power-efficient long-reach links.
- [[D06.06 Scale-Up vs. Scale-Out]] — the two-tier growth model: scale-up (NVLink in-rack) vs scale-out (IB/Ethernet across racks), and which parallelism strategy lives on each layer.

## Connections to other domains

- [[D05.02 NVLink & NVSwitch]] — the scale-up fabric inside the node; D06.01 and D06.06 pick up exactly where NVLink's rack-internal domain ends.
- [[D05.04 NICs & DPUs]] — the NIC/DPU is the endpoint of every fabric in this domain; RoCE, RDMA, and congestion control all execute on this hardware.
- [[D12.04 Distributed Parallelism]] — tensor/pipeline/data parallelism decide which collectives run where, directly driving the scale-up vs scale-out split in D06.06.
- [[D10.04 Math & Communication Libraries]] — NCCL/RCCL and MPI implement the collectives of D06.04 on top of the RDMA transport.
- [[D08.02 Direct-to-Chip (DTC) Liquid Cooling]] — the cooling answer to the rack-density wall in D06.01; liquid cooling is what makes 100+ kW rack-scale possible.
- [[D07.07 Datacenter Power Chain]] — high-density rack-scale needs HVDC/busbar power delivery, the upstream half of the power problem D06.01 raises.
- [[D01.09 Photonics Physics]] — the device physics beneath the optical transceivers and silicon photonics of D06.05.
- [[D15.04 Networking & Distributed Fundamentals]] — the theoretical underpinnings (latency/bandwidth, congestion, consistency) beneath the topology and transport choices here.
