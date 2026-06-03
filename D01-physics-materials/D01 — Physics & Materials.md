---
title: "D01 — Physics & Materials"
domain: D01
type: overview
layer: hardware
topic_count: 9
tags: [ai-stack, physics-materials, overview, moc]
---

# D01 — Physics & Materials

> Domain overview & map. This domain covers 9 topics: the solid-state physics of silicon and compound semiconductors — from doping a crystal, to the transistor switch, to logic, power, scaling, memory, reliability, and light — the bedrock everything else in the stack is built on.

## The thread

This domain is the ground floor of the whole knowledge base, and the topics build in a strict causal chain. It starts with **why silicon conducts at all** — band theory, doping, and the PN junction ([[D01.01 Semiconductors & Silicon]]). Add a control electrode to that junction and you get the **transistor** ([[D01.02 The Transistor]]), the voltage-controlled switch. Wire those switches in complementary pairs and you get **logic gates, memory, and arithmetic** ([[D01.03 Logic from Transistors]]). But every switching event burns energy, so the next link is **power and heat** ([[D01.04 Power & Heat Basics]]) — the P = αCV²f reality that governs everything downstream. The drive to pack more switches into less area while holding power constant is **scaling** ([[D01.05 Scaling — Moore's Law, Dennard Scaling, FinFET, and GAA]]), the story of Moore's Law, Dennard's collapse, and the FinFET→GAA device geometries that keep it alive.

From there the domain branches into the specialized physics the rest of the datacenter depends on. **Compound wide-bandgap semiconductors** ([[D01.06 Compound Wide-Bandgap Semiconductors]]) cover the SiC/GaN materials behind efficient power conversion and RF. **Memory device physics** ([[D01.07 Memory Device Physics]]) explains how SRAM, DRAM, and flash actually hold a bit. **Reliability physics** ([[D01.08 Reliability Physics]]) is why chips eventually wear out — BTI, electromigration, TDDB, soft errors. And **photonics physics** ([[D01.09 Photonics Physics]]) covers photons, total internal reflection, and the optoelectronic devices that move data as light. Read the first five in order; the last four can be read as needed.

## Topics

- [[D01.01 Semiconductors & Silicon]] — band theory, N/P doping, carriers, and the PN-junction diode that makes silicon a controllable conductor.
- [[D01.02 The Transistor]] — the MOSFET as a voltage-controlled switch: the field effect, operating regions, and the CMOS complementary pair.
- [[D01.03 Logic from Transistors]] — how switches become Boolean gates (NAND completeness), latches, adders, and the path from gates to a CPU.
- [[D01.04 Power & Heat Basics]] — dynamic, short-circuit, and leakage power; the P = αCV²f formula, the power wall, and where heat comes from.
- [[D01.05 Scaling — Moore's Law, Dennard Scaling, FinFET, and GAA]] — Moore's Law, Dennard scaling and its breakdown, and the FinFET/GAA device geometries that extend it.
- [[D01.06 Compound Wide-Bandgap Semiconductors]] — SiC, GaN, and III-V materials: wide bandgaps for high-voltage, high-temperature, fast-switching power and RF devices.
- [[D01.07 Memory Device Physics]] — how SRAM latches, DRAM capacitors, and flash floating gates physically store a bit (and why DRAM must refresh).
- [[D01.08 Reliability Physics]] — wear-out mechanisms (BTI, HCI, TDDB, electromigration), soft errors, the bathtub curve, and accelerated-life testing.
- [[D01.09 Photonics Physics]] — photons, total internal reflection, semiconductor optoelectronics (LEDs, lasers, photodiodes), and the basis of optical interconnect.

## Connections to other domains

- [[D02.01 Sand to Wafer]] — turns the silicon crystal physics here into a manufacturable wafer; the doping and crystal concepts of D01.01 are the raw input to fabrication.
- [[D02.04 Process Nodes — Beginner to Expert Explainer]] — the practical, industrial continuation of the scaling story in [[D01.05 Scaling — Moore's Law, Dennard Scaling, FinFET, and GAA]] (what "5nm" actually means).
- [[D03.04 DRAM Technology]] — builds product-scale DRAM on the 1T1C cell physics introduced in [[D01.07 Memory Device Physics]].
- [[D03.05 NAND Flash & SSD]] — extends the floating-gate / Fowler-Nordheim tunneling physics of [[D01.07 Memory Device Physics]] into 3D NAND and SSDs.
- [[D04.08 CPU Microarchitecture]] — the architectural layer that sits directly on the logic primitives built in [[D01.03 Logic from Transistors]].
- [[D05.05 Board Power Delivery]] — applies the CMOS power model of [[D01.04 Power & Heat Basics]] and the wide-bandgap converters of [[D01.06 Compound Wide-Bandgap Semiconductors]] at the board level.
- [[D06.05 Optical Interconnect]] — the datacenter-scale application of the optoelectronics and TIR fundamentals in [[D01.09 Photonics Physics]].
- [[D15.02 Computer Architecture]] — the foundations track that abstracts the transistor-to-logic-to-machine progression of D01.02/D01.03 into general computing theory.
