---
title: "D03 — Packaging & Memory"
domain: D03
type: overview
layer: hardware
topic_count: 6
tags: [ai-stack, packaging-memory, overview, moc]
---

# D03 — Packaging & Memory

> Domain overview & map. This domain covers 6 topics: how finished silicon dies are assembled into multi-chip packages, paired with high-bandwidth and commodity memory, and tested into working products — the bridge between a fabricated wafer and a usable compute chip.

## The thread

Once a wafer leaves the fab, raw silicon is useless until it is connected to the world and fed with memory. This domain follows that back-end journey. It opens with **Advanced Packaging** — the shift from simple plastic shells to chiplets, 2.5D interposers, and 3D stacking, driven by the IO-vs-transistor mismatch and the rising cost of monolithic dies. The single most important thing those packages carry is memory, so the thread moves to **HBM & Memory Stacking**, which beats the "memory wall" by stacking DRAM vertically over thousands of TSVs to feed bandwidth-starved AI accelerators. HBM and chiplets cannot sit on an ordinary PCB, which motivates **Substrates & Interposers** — the ABF substrates, RDLs, micro-bumps, silicon interposers, and TSVs that physically route the package and manage CTE-mismatch warpage.

From the package, the thread turns to the memory devices themselves: **DRAM Technology** explains the 1T1C cell, refresh, prefetch, and the DDR/LPDDR/GDDR/HBM family tree that underlies the bandwidth story; **NAND Flash & SSD** covers the non-volatile storage tier — cells, blocks, the Flash Translation Layer, wear, and the SSD as a system. Finally, none of this ships without **OSAT & Semiconductor Test** — the outsourced assembly-and-test ecosystem and the wafer-sort-to-system-level-test flow that turns known-good dies into binned, sellable product. Read in id order, each topic supplies a prerequisite for the next: package → what it carries → what it sits on → the memory physics → storage → the assembly and test that make it real.

## Topics

- [[D03.01 Advanced Packaging]] — why packaging went from plastic shells to chiplets, 2.5D, 3D, and hybrid bonding; the IO/transistor mismatch and chiplet economics.
- [[D03.02 HBM & Memory Stacking]] — the memory wall and HBM's answer: vertically stacked DRAM, TSVs, 1024/2048-bit interfaces, and the HBM1→HBM4E roadmap.
- [[D03.03 Substrates & Interposers]] — ABF substrates, RDLs, the bump-interconnect hierarchy, silicon interposers, TSVs, and managing CTE-mismatch warpage.
- [[D03.04 DRAM Technology]] — the 1T1C cell, sense amps, refresh, prefetch architecture, timings, and the DDR/LPDDR/GDDR memory families.
- [[D03.05 NAND Flash & SSD]] — how flash traps charge, the cell/page/block/plane hierarchy, SLC→QLC tradeoffs, the Flash Translation Layer, and SSD architecture.
- [[D03.06 OSAT & Semiconductor Test]] — the outsourced assembly-and-test industry and the multi-insertion flow from wafer sort and burn-in through final test and binning.

## Connections to other domains

- [[D02.05 Yield, Defects, and Binning]] — front-end wafer yield and binning feed directly into the back-end sort/test and speed-binning covered by OSAT & test.
- [[D01.07 Memory Device Physics]] — the device-level physics of capacitors, charge storage, and leakage that underpins DRAM cells and NAND flash.
- [[D04.06 On-chip Memory & Bandwidth]] — HBM is the off-package partner to the on-chip SRAM/cache hierarchy the compute chip exposes to its execution units.
- [[D04.02 GPU Internals]] — modern GPUs are the canonical consumer of HBM stacks and the advanced 2.5D packaging described here.
- [[D02.01 Sand to Wafer]] — the front-end wafer fabrication step that produces the dies this domain dices, assembles, and stacks.
- [[D14.01 Supply Chain Geopolitics]] — the ABF, HBM, and OSAT oligopolies (Ajinomoto, SK hynix, ASE/Amkor) are critical chokepoints in the global chip supply chain.
- [[D08.02 Direct-to-Chip (DTC) Liquid Cooling]] — densely stacked 3D packages and HBM concentrate heat, forcing the liquid-cooling solutions covered downstream.
- [[D13.02 KV Cache]] — HBM capacity and bandwidth set the hard ceiling on inference KV-cache size and serving throughput.
