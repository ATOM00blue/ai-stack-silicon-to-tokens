---
title: "D02 — Chip Fabrication"
domain: D02
type: overview
layer: hardware
topic_count: 11
tags: [ai-stack, fabrication, overview, moc]
---

# D02 — Chip Fabrication

> Domain overview & map. This domain covers 11 topics: how a slug of purified sand becomes a patterned silicon wafer — the materials, machines, chemistry, optics, process generations, economics, and facilities behind turning raw silicon into working chips.

## The thread

Chip fabrication is industrial alchemy: it turns beach sand into the most intricate objects humanity builds. The natural learning order starts with the substrate itself — [[D02.01 Sand to Wafer]] purifies quartz into 11-nines silicon and grows it into single-crystal wafers. Onto that blank canvas the fab prints circuitry: [[D02.02 Photolithography & EUV Lithography]] is the nanoscale stencil-printing step governed by the Rayleigh equation, and [[D02.03 Etch - Deposition - Implant - CMP]] is the deposit-pattern-etch-dope-planarize cycle, repeated hundreds of times, that actually carves transistors into the wafer. With the core unit processes in hand, [[D02.04 Process Nodes — Beginner to Expert Explainer]] explains how the industry names and measures generations of progress (and why "3 nm" is marketing, not a physical length), while [[D02.05 Yield, Defects, and Binning]] confronts the hard truth that not every die works and shows how fabs model, sort, and salvage the survivors.

The remaining topics widen the lens from the process flow to the apparatus and business around it. [[D02.06 Foundries & The Industry]] covers the IDM / fabless / pure-play foundry models and how Morris Chang's TSMC created the modern ecosystem. The last cluster opens the toolbox: [[D02.07 Photomasks & Reticles]] are the stencils light shines through; [[D02.08 Computational Lithography & Design for Manufacturing (DFM)]] is the math (OPC, ILT, SMO) that pre-distorts those masks so sub-wavelength features print correctly; [[D02.09 Wafer Fab Equipment]] is the $135 B market of machines (ASML, AMAT, Lam, TEL, KLA) that run every step; [[D02.10 Semiconductor Fabrication Materials & Chemicals]] is the ultra-pure feedstock — wafers, photoresist, gases, UPW, slurries — they consume; and [[D02.11 Semiconductor Fab Facility]] is the multi-billion-dollar cleanroom building that houses it all. Together they form one arc: substrate → patterning → process generations → yield → industry → the tools, materials, and buildings that make it physically possible.

## Topics

- [[D02.01 Sand to Wafer]] — How quartz sand becomes 9N–11N electronic-grade silicon and is grown (Czochralski / float-zone) and sliced into single-crystal wafers.
- [[D02.02 Photolithography & EUV Lithography]] — Light-based stencil printing of circuit patterns: the resist process flow, the Rayleigh CD = k1·λ/NA equation, and the wavelength march down to 13.5 nm EUV.
- [[D02.03 Etch - Deposition - Implant - CMP]] — The four workhorse unit processes — depositing thin films (CVD/PVD/ALD/epitaxy), etching, ion implantation doping, and chemical-mechanical planarization — cycled hundreds of times per chip.
- [[D02.04 Process Nodes — Beginner to Expert Explainer]] — Why node names (5/3/2 nm) are generation labels not physical sizes, the PPA/PPAC metric, and the planar→FinFET→GAA→forksheet transistor ladder.
- [[D02.05 Yield, Defects, and Binning]] — Why not every die works: the four-stage yield chain, random vs. systematic defects, Murphy/Poisson yield models, cleanroom classes, and sorting good chips into speed/feature bins.
- [[D02.06 Foundries & The Industry]] — The IDM / pure-play foundry / fabless / OSAT business models and the origin of TSMC and the foundry-fabless ecosystem.
- [[D02.07 Photomasks & Reticles]] — The glass-and-chromium stencils light prints through: mask vs. reticle, mask data prep, phase-shift masks, pellicles, and defect inspection.
- [[D02.08 Computational Lithography & Design for Manufacturing (DFM)]] — The algorithms (OPC, ILT, SMO, SRAFs) that pre-warp masks to beat the optical proximity effect, plus the DFM rules that make designs printable.
- [[D02.09 Wafer Fab Equipment]] — The machines that run every fab step and the WFE market: lithography, deposition, etch, CMP, implant, metrology, and the Big Five vendors.
- [[D02.10 Semiconductor Fabrication Materials & Chemicals]] — The ultra-pure consumables — silicon wafers, photoresist, ultrapure water, process gases, CMP slurries, sputtering targets — and their concentrated, fragile supply chains.
- [[D02.11 Semiconductor Fab Facility]] — The cleanroom building itself: vertical fab structure, ISO 14644 air classes, sub-fab utilities, vibration/contamination control, and why a fab costs ~$10–20 B.

## Connections to other domains

- [[D01.01 Semiconductors & Silicon]] — The device-physics foundation for why silicon is the substrate; D02.01 is the industrial process that realizes it.
- [[D01.05 Scaling — Moore's Law, Dennard Scaling, FinFET, and GAA]] — The physics of transistor scaling that drives the process-node ladder and architecture changes in D02.04.
- [[D04.07 Chip Design & EDA]] — Where the GDSII/OASIS layouts come from that feed mask data prep (D02.07) and the DFM/computational-litho corrections in D02.08.
- [[D03.01 Advanced Packaging]] — The back-end stage that takes finished wafers/dies from this domain and assembles them into modules.
- [[D03.06 OSAT & Semiconductor Test]] — Outsourced assembly and test that extends the testing/binning of D02.05 and the fabless-OSAT model of D02.06.
- [[D14.01 Supply Chain Geopolitics]] — The geopolitics of the concentrated foundry (D02.06), equipment (D02.09), and materials (D02.10) supply chains.
- [[D02.04 Process Nodes — Beginner to Expert Explainer]] cross-links to [[D04.01 CPU vs GPU vs ASIC]] — what these fabricated nodes are ultimately used to build.
- [[D09.01 Datacenter Anatomy]] — The fab facility (D02.11) is a sibling of the datacenter as an ultra-engineered, utility-heavy building with strict environmental control.
