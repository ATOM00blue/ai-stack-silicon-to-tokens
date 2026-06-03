---
title: "D11 — Data"
domain: D11
type: overview
layer: model
topic_count: 7
tags: [ai-stack, data, overview, moc]
---

# D11 — Data

> Domain overview & map. This domain covers 7 topics: how raw web text becomes the curated, tokenized, mixed, synthetic, and human-labeled corpus that LLMs train on — and the copyright law that governs it all.

## The thread

Everything an LLM "knows" enters through its training data, and this domain follows that data from the open internet to the model's input pipeline. It starts with **sourcing** — where the trillions of tokens come from (Common Crawl, books, code, Wikipedia) and why only a few percent of raw bytes survive. The surviving bytes are then **cleaned**: an ordered pipeline of extraction, language ID, exact and fuzzy deduplication, heuristic and classifier quality filtering, PII removal, and benchmark decontamination. Once the corpus is clean, it must be **tokenized** into the integer sequences models actually consume (BPE, WordPiece, Unigram), because token efficiency sets sequence length, cost, and even reasoning behavior.

With clean tokens in hand, the remaining topics decide *what* the model sees and *in what proportion*. **Data mixing & curriculum** chooses the recipe across domains and the order data is presented, using methods like DoReMi and data-mixing laws. **Synthetic data** addresses the looming exhaustion of human text by generating new examples via distillation and self-improvement — while guarding against model collapse. **Labeling & RLHF data** supplies the human preference comparisons that align a pretrained model to be helpful and harmless. Finally, **legal & licensing** wraps the whole enterprise: the copyright, fair-use, and TDM questions that determine which data is even permissible to use. Together they form the upstream feedstock for D12 (Training) and D13 (Serving).

## Topics

- [[D11.01 LLM Training Data Sources & Curation]] — where LLM pretraining data comes from (Common Crawl, books, code, Wikipedia), the multi-stage curation funnel, and why only 2–10% of raw bytes survive.
- [[D11.02 Data Cleaning, Deduplication & Filtering]] — the eight-stage cleaning pipeline: extraction, language ID, exact/fuzzy dedup (MinHash/LSH), heuristic and classifier quality filters, PII removal, and benchmark decontamination.
- [[D11.03 Tokenization]] — converting text to integer tokens via subword algorithms (BPE, WordPiece, Unigram), byte-level encoding, the normalize→pre-tokenize→model→post-process pipeline, and vocabulary tradeoffs.
- [[D11.04 Data Mixing & Curriculum Learning]] — choosing domain proportions and presentation order, cross-domain spillover, and automated methods (DoReMi, data-mixing laws, BiMix, online mixing).
- [[D11.05 Synthetic Data for LLMs]] — generating training data with models (distillation vs. self-improvement), Self-Instruct/Evol-Instruct/rephrasing, quality-control stacks, and avoiding model collapse.
- [[D11.06 Labeling & RLHF Data]] — collecting human preference comparisons, reward-model training (Bradley-Terry), the SFT→reward-model→PPO pipeline, alignment criteria, and annotation quality.
- [[D11.07 Legal & Licensing for AI Training Data]] — copyright, fair use (the four-factor test), EU/Japan/UK TDM regimes, landmark cases (Bartz v. Anthropic, NYT v. OpenAI), and the shadow-library liability problem.

## Connections to other domains

- [[D12.01 Training Loop]] — the curated, tokenized corpus from this domain is the direct input to the training loop; data quality and quantity set what the loop can learn.
- [[D12.06 Scaling Laws]] — Chinchilla-style compute-optimal scaling (~20 tokens/parameter) determines how many tokens are needed, driving the sourcing and synthetic-data strategies here.
- [[D12.08 Post-Training]] — RLHF/preference data (D11.06) and synthetic instruction data (D11.05) are the feedstock for the SFT and alignment stages of post-training.
- [[D12.02 Transformer & Attention]] — tokenization (D11.03) defines the token sequences and embedding-table lookups the Transformer operates on; context-window limits flow from token compression.
- [[D10.07 Storage & Checkpointing]] — petabyte-scale corpora and curation pipelines depend on the parallel filesystems and data infrastructure described in low-level software.
- [[D12.09 LLM Evaluation & Benchmarking]] — benchmark decontamination in the cleaning stage exists precisely to keep evaluation honest; test-set leakage corrupts the benchmarks measured here.
- [[D14.02 AI Infrastructure Economics]] — data acquisition, licensing deals, and annotation labor are major cost lines that shape model economics alongside compute.
- [[D15.01 Mathematical Foundations for Deep Learning]] — the embedding spaces, entropy-based proxies, and distributional reasoning behind mixing and tokenization rest on these mathematical foundations.
