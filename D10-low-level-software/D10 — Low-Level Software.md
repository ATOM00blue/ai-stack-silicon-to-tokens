---
title: "D10 — Low-Level Software"
domain: D10
type: overview
layer: software
topic_count: 7
tags: [ai-stack, low-level-software, overview, moc]
---

# D10 — Low-Level Software

> Domain overview & map. This domain covers 7 topics: the software stack that turns bare datacenter silicon into a programmable AI supercomputer — from power-on firmware up through GPU drivers, the CUDA/ROCm programming model, optimized math/comm libraries, kernels and compilers, container orchestration, and storage/checkpointing.

## The thread

Hardware is inert until software brings it to life, and this domain follows that bring-up from the bottom up. **Firmware** (D10.01) is the very first code to run after a CPU leaves reset — it discovers RAM, initializes hardware, establishes a root of trust, and hands off to the OS. Once an OS is running, a **GPU driver** (D10.02) is what lets any process actually talk to the accelerator, splitting into a user-mode half that builds command buffers and a kernel-mode half that owns the hardware. On top of the driver sits the **CUDA/ROCm programming model** (D10.03): the host/device split, the thread→block→grid hierarchy, and the memory model that make thousands of cores programmable.

From there the stack climbs toward performance and scale. Almost nobody writes raw GEMM by hand, so **math & communication libraries** (D10.04) — cuBLAS, cuDNN, CUTLASS, NCCL — supply near-peak kernels and multi-GPU collectives, while **GPU kernels & compilers** (D10.05) cover how those kernels are actually authored, fused, and compiled (nvcc/PTX, Triton, FlashAttention, XLA, torch.compile) when a library doesn't already have what you need. Finally, single nodes must become clusters: **OS containers & orchestration** (D10.06) package and schedule GPU jobs across machines (namespaces/cgroups, Docker, Kubernetes, Slurm, Ray), and **storage & checkpointing** (D10.07) keeps multi-week training runs alive against constant hardware failure with parallel filesystems and optimally-spaced checkpoints. Together these layers are the connective tissue between the physical machine (D04–D09) and the AI workloads that run on it (D11–D13).

## Topics

- [[D10.01 Firmware]] — How a machine boots from the reset vector through BIOS/UEFI PI phases, Secure Boot and hardware roots of trust, and out-of-band management (BMC/IPMI/Redfish, OpenBMC).
- [[D10.02 GPU Drivers]] — The user-mode/kernel-mode driver split, command and ring buffers, Linux DRM and Windows WDDM models, GPU memory management, and the CUDA driver API path to hardware.
- [[D10.03 CUDA & ROCm]] — The GPU programming model: host/device code, the thread/block/grid hierarchy, SM and memory architecture, streams and warp-level primitives, plus ROCm/HIP and SYCL portability.
- [[D10.04 Math & Communication Libraries]] — Pre-optimized building blocks frameworks depend on: cuBLAS/cuDNN/CUTLASS for GEMM, convolution and attention, and NCCL for AllReduce and other multi-GPU collectives.
- [[D10.05 GPU Kernels & Compilers]] — Writing and compiling high-performance kernels: SIMT coalescing and occupancy, the nvcc→PTX→cubin pipeline, FlashAttention, Triton, XLA, and torch.compile.
- [[D10.06 OS Containers & Orchestration]] — Linux namespaces and cgroups, the Docker/containerd/runc stack and OCI, and cluster schedulers (Kubernetes, Slurm, Ray) with GPU sharing and gang scheduling.
- [[D10.07 Storage & Checkpointing]] — The ML storage hierarchy, parallel filesystems (Lustre/WEKA/GPFS), checkpoint composition and size, and the Young/Daly formula for optimal checkpoint frequency at scale.

## Connections to other domains

- [[D04.02 GPU Internals]] — Drivers, CUDA, and kernels program exactly the SMs, warp schedulers, tensor cores, and on-chip memory described in the GPU hardware topic.
- [[D04.05 Number Formats & Precision]] — The FP8/TF32/BF16 math modes used by cuBLAS, CUTLASS, and kernel code are defined by the hardware number-format topic.
- [[D15.02 Computer Architecture]] — Firmware boot, the memory hierarchy, and the host/device model build directly on fundamental CPU and memory architecture.
- [[D12.04 Distributed Parallelism]] — Data/tensor/pipeline parallelism is implemented on top of NCCL collectives and the orchestration layer covered here.
- [[D12.05 Distributed Training Frameworks]] — PyTorch, Megatron, and DeepSpeed reach hardware through the driver, CUDA runtime, and math/comm libraries in this domain.
- [[D12.07 Fault Tolerance]] — Training resilience depends on the checkpointing and parallel-storage machinery in D10.07.
- [[D06.04 Collectives & RDMA]] — NCCL's AllReduce maps onto the RDMA transports and collective algorithms defined at the network layer.
- [[D13.01 Inference Engines]] — Serving stacks (vLLM, TensorRT-LLM) sit atop the same drivers, kernels, and CUDA runtime, often using custom FlashAttention-style kernels.
- [[D05.04 NICs & DPUs]] — DPUs and SmartNICs run their own firmware/BMC and offload the networking that GPU drivers and collectives rely on.
