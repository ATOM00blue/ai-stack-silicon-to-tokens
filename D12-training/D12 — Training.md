---
title: "D12 — Training"
domain: D12
type: overview
layer: model
topic_count: 9
tags: [ai-stack, training, overview, moc]
---

# D12 — Training

> Domain overview & map. This domain covers 9 topics: how a stack of GPUs and a curated token stream become a trained, aligned, and benchmarked frontier model — the loop, the architecture, the parallelism, the laws, and the post-training that follow.

## The thread

Training starts with the **[[D12.01 Training Loop]]** — the forward/backward/optimizer cycle and the gradient-descent math that lets any network learn. Modern language models implement that loop over a specific architecture, the **[[D12.02 Transformer & Attention]]** stack, whose sparse variant, **[[D12.03 Mixture of Experts (MoE)]]**, decouples model capacity from per-token compute. Because a frontier model no longer fits on one GPU, the loop must be split across thousands of devices: **[[D12.04 Distributed Parallelism]]** defines the data/tensor/pipeline/sequence/expert dimensions, and **[[D12.05 Distributed Training Frameworks]]** (PyTorch/FSDP, DeepSpeed/ZeRO, JAX, Megatron) are the software that actually orchestrates it.

With the mechanics in place, the question becomes how big and how long. **[[D12.06 Scaling Laws]]** (Kaplan, Chinchilla) predict the loss you get for a given parameter/data/compute budget and tell you how to allocate it. At cluster scale a failure happens every few hours, so **[[D12.07 Fault Tolerance]]** — checkpointing, the Young-Daly interval, and recovery — keeps a months-long run alive. Once pretraining converges, **[[D12.08 Post-Training]]** (SFT, RLHF/DPO, RLVR) turns the document-simulator into a helpful, aligned assistant, and **[[D12.09 LLM Evaluation & Benchmarking]]** measures whether any of it actually worked. Read in id order, the topics move from a single gradient step to a fleet-wide, evaluated, production model.

## Topics

- [[D12.01 Training Loop]] — the five-step forward/loss/backward/optimizer/zero-grad cycle, backpropagation, mini-batches, learning-rate schedules, and what convergence means.
- [[D12.02 Transformer & Attention]] — Q/K/V scaled dot-product attention, multi-head attention, positional encoding, causal masking, and the decoder-only architecture behind every modern LLM.
- [[D12.03 Mixture of Experts (MoE)]] — sparse FFN experts plus a router, top-K routing, load balancing, and the active-vs-total parameter trade-off that powers DeepSeek-V3, Mixtral, and Llama 4.
- [[D12.04 Distributed Parallelism]] — splitting training across GPUs along data (DDP, ZeRO/FSDP), tensor, pipeline, sequence, and expert dimensions, and the memory math that forces it.
- [[D12.05 Distributed Training Frameworks]] — PyTorch, TensorFlow, and JAX plus FSDP2, DeepSpeed ZeRO, and Megatron — the autodiff engines and sharding software that run distributed training.
- [[D12.06 Scaling Laws]] — power-law relationships between loss, parameters, data, and compute; Kaplan vs Chinchilla; the C ≈ 6ND identity and compute-optimal allocation (~20 tokens/parameter).
- [[D12.07 Fault Tolerance]] — cluster MTBF math, failure taxonomy, goodput, checkpoint/restart, the Young-Daly optimal interval, and recovery for runs spanning thousands of GPUs.
- [[D12.08 Post-Training]] — the SFT → preference-alignment (RLHF/DPO) → RLVR pipeline, reward models, and parameter-efficient methods (LoRA/QLoRA) that align a base model into an assistant.
- [[D12.09 LLM Evaluation & Benchmarking]] — benchmark categories (MMLU, GPQA, HumanEval, SWE-bench, Chatbot Arena), scoring metrics, pass@k, and LLM-as-judge with its biases.

## Connections to other domains

- [[D15.01 Mathematical Foundations for Deep Learning]] — the calculus, linear algebra, and probability the training loop, backpropagation, and scaling laws are built on.
- [[D11.03 Tokenization]] — turns curated text into the token stream the training loop consumes; D12.06's data budget is measured in tokens.
- [[D11.06 Labeling & RLHF Data]] — supplies the demonstrations and preference comparisons that drive D12.08 SFT and RLHF.
- [[D10.05 GPU Kernels & Compilers]] — the fused attention/matmul kernels that make the transformer forward and backward passes fast on real hardware.
- [[D10.04 Math & Communication Libraries]] — the NCCL collectives and BLAS routines that implement the all-reduce/all-gather behind distributed parallelism.
- [[D06.04 Collectives & RDMA]] — the network primitives (all-reduce, reduce-scatter) whose cost determines whether distributed training scales.
- [[D10.07 Storage & Checkpointing]] — the storage and checkpoint-write path that D12.07 fault tolerance depends on to survive failures.
- [[D13.01 Inference Engines]] — where a trained, post-trained model goes next: serving the weights this domain produces.
