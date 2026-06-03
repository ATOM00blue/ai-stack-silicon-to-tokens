---
title: "D14 — Industry, Supply Chain & Economics"
domain: D14
type: overview
layer: economics
topic_count: 3
tags: [ai-stack, industry-supply-economics, overview, moc]
---

# D14 — Industry, Supply Chain & Economics

> Domain overview & map. This domain covers 3 topics: the geopolitical supply chain, the economics, and the history & players of the AI hardware industry — who can build advanced AI compute, what it costs, and how today's trillion-dollar market emerged.

## The thread

These three topics answer "given the physics and architectures elsewhere in the vault, who actually builds this stuff, at what cost, and under what constraints?" [[D14.01 Supply Chain Geopolitics]] comes first because it sets the boundary conditions: a modern AI chip crosses 70+ borders, and a handful of firms — NVIDIA in design, ASML in EUV lithography, TSMC in fabrication — form chokepoints that nations weaponize through export controls and mineral restrictions. That establishes *what is physically possible to manufacture and for whom*.

[[D14.02 AI Infrastructure Economics]] then layers on *whether building it is financially viable* — from a B200's ~$6,400 COGS and ~82% chip margin, up through a 100-GPU cluster's $15.7M five-year TCO, to the $1.04T global capex year and the structural tension between efficiency gains and demand growth. Finally, [[D14.03 History & Players]] explains *how we got here*: NVIDIA's founding, the CUDA bet, the 2012 AlexNet moment, ten GPU architecture generations, and the competitor and neocloud landscape that now contests the trillion-dollar cycle. Read in order, the domain moves from constraint → cost → causation.

## Topics

- [[D14.01 Supply Chain Geopolitics]] — maps the semiconductor supply chain as a geopolitical system: the NVIDIA/ASML/TSMC chokepoint triangle, how EUV lithography works and why China can't replicate it, the 2018–2025 US export-control timeline, China's mineral retaliation, the CHIPS Act and TSMC Arizona, and packaging/HBM as the true bottleneck.
- [[D14.02 AI Infrastructure Economics]] — the financial framework from chip COGS through rack TCO to trillion-dollar capex: GPU margins, 5-year TCO modeling, cloud-vs-on-prem breakeven, depreciation, the GPU rental market, the $500B revenue-gap question, goodput theory, and token economics.
- [[D14.03 History & Players]] — the arc from NVIDIA's 1993 founding through CUDA (2006), AlexNet (2012), and Tensor Cores (2017) across ten architecture generations; compute-growth eras, hardware progress rates, the memory wall, the AMD/Google/ASIC competitor landscape, and the neocloud (CoreWeave) revolution.

## Connections to other domains

- [[D02.02 Photolithography & EUV Lithography]] — D14.01's EUV chokepoint (ASML, 13.5 nm light, tin-droplet plasma) is the industrial face of the lithography physics taught here.
- [[D02.06 Foundries & The Industry]] — TSMC's ~90% advanced-fab share and the fab-industry structure underpin D14.01's geopolitics and D14.02's capex.
- [[D03.01 Advanced Packaging]] — D14.01 and D14.02 both identify CoWoS packaging, not logic, as the binding bottleneck covered in detail here.
- [[D03.02 HBM & Memory Stacking]] — HBM export restrictions (D14.01) and the memory wall (D14.03) trace back to the stacking technology described here.
- [[D04.02 GPU Internals]] — the Tensor Cores, NVLink, and HBM that D14.03 frames as competitive moats are explained architecturally here.
- [[D10.03 CUDA & ROCm]] — D14's recurring "CUDA moat" claim (vs. AMD's lagging ROCm) is the software lock-in detailed in this topic.
- [[D13.09 Inference Economics]] — D14.02's token economics ($/M tokens) and serving-cost models are the inference-side complement to this topic.
- [[D12.06 Scaling Laws]] — the 4–5×/year frontier compute-demand growth that drives D14.02's capex cycle and D14.03's compute-growth eras is grounded here.
