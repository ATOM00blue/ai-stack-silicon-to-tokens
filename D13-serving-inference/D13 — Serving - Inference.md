---
title: "D13 — Serving / Inference"
domain: D13
type: overview
layer: model
topic_count: 9
tags: [ai-stack, serving-inference, overview, moc]
---

# D13 — Serving / Inference

> Domain overview & map. This domain covers 9 topics: how a trained model is run in production — the engines, memory tricks, scheduling, decoding accelerators, quantization, performance metrics, scaling, the API product surface, and the economics that tie it all together.

## The thread

Once a model is trained (D12), the job flips from "learn the weights" to "run the weights cheaply, fast, and at scale" — a different engineering problem because LLM generation is autoregressive and **memory-bandwidth-bound**, not compute-bound. The thread starts with the **inference engines** (vLLM, TGI, TensorRT-LLM, SGLang) that orchestrate the two phases of generation, prefill and decode. The single biggest memory cost in that loop is the **KV cache**, so it comes next, along with PagedAttention, the system-level idea that makes it tractable. Because the decode phase wastes GPU compute on one request, **batching & scheduling** (continuous/iteration-level batching) amortizes weight loads across many requests — the core throughput lever. From there, two orthogonal accelerators reduce the work itself: **speculative decoding** produces multiple tokens per verification step with zero quality loss, and **quantization** shrinks weights and KV cache to lower precision.

With the mechanics in hand, the domain turns to outcomes and operations. **Latency & throughput** defines the metrics (TTFT, TPOT, TPS) and the roofline physics governing every tuning decision. **Autoscaling & multi-region** confronts the fact that traditional CPU/memory autoscaling is blind to GPU-bound, KV-cache-limited, slow-to-cold-start inference. The **API product layer** wraps raw inference in streaming, structured outputs, rate limits, and token billing. Finally, **inference economics** ties batching, utilization, and pricing into the per-token vs dedicated-capacity decisions that determine whether a deployment is profitable. Read top to bottom: each topic assumes the mechanism introduced before it.

## Topics

- [[D13.01 Inference Engines]] — what an inference engine does: the prefill/decode split, continuous batching, PagedAttention, chunked prefill, and the major engines (vLLM, TGI, TensorRT-LLM, SGLang).
- [[D13.02 KV Cache]] — why attention caches keys/values, the O(N²)→O(T²) work it saves, its memory-cost formula, and PagedAttention/compression/offloading/quantization to manage it.
- [[D13.03 Batching & Scheduling for LLM Inference]] — static vs dynamic vs continuous batching, selective/ragged batching, iteration-level scheduling, and the ~23× throughput gains from batching plus PagedAttention.
- [[D13.04 Speculative Decoding]] — the draft-then-verify loop, acceptance math, and method families (independent draft models, EAGLE, Medusa, lookahead) that yield ~2–3× speedups with no quality loss.
- [[D13.05 Quantization for Inference]] — reducing weights/activations/KV cache to INT8/FP8/INT4, symmetric vs asymmetric schemes, calibration, PTQ vs QAT, and methods like GPTQ, AWQ, SmoothQuant, GGUF.
- [[D13.06 Latency & Throughput in LLM Inference]] — the four core metrics (TTFT, TPOT/ITL, TPS, RPS), percentiles, the latency-throughput tradeoff, and the roofline model of prefill (compute-bound) vs decode (bandwidth-bound).
- [[D13.07 Autoscaling & Multi-Region Inference]] — why CPU/memory HPA fails for inference, the right signals (queue depth, KV-cache utilization, tokens/sec), cold-start lag, and multi-region routing.
- [[D13.08 API Product Layer]] — the billable, multi-tenant surface: SSE streaming, token-based pricing and prompt caching, structured outputs via constrained decoding, rate limits, and gateway design.
- [[D13.09 Inference Economics]] — per-token vs dedicated-capacity crossover, unit cost from GPU-hour ÷ tokens, batching as the core economic lever, utilization breakevens, and the ~1,200× price collapse.

## Connections to other domains

- [[D12.02 Transformer & Attention]] — the attention mechanism whose key/value tensors become the KV cache, and the architecture every inference engine executes.
- [[D12.08 Post-Training]] — RLHF/SFT produce the served model; serving is the deployment endpoint of the post-training pipeline.
- [[D04.05 Number Formats & Precision]] — the FP16/BF16/FP8/INT8/INT4 formats that inference quantization (D13.05) trades down to.
- [[D04.06 On-chip Memory & Bandwidth]] — HBM bandwidth is the literal bottleneck behind decode being memory-bound; the roofline ceiling (D13.06) is set by this hardware.
- [[D10.03 CUDA & ROCm]] — the GPU programming runtimes that inference engines build on, with their math and communication libraries.
- [[D10.05 GPU Kernels & Compilers]] — FlashAttention and fused, variable-length kernels underpin engine throughput and constrained-decoding logit masks.
- [[D12.04 Distributed Parallelism]] — tensor/pipeline parallelism used to serve models too large for one GPU mirrors the parallelism used in training.
- [[D14.02 AI Infrastructure Economics]] — the broader capex/opex picture into which D13.09's per-token serving economics feeds.
