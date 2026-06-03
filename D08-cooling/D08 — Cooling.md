---
title: "D08 — Cooling"
domain: D08
type: overview
layer: facility
topic_count: 6
tags: [ai-stack, cooling, overview, moc]
---

# D08 — Cooling

> Domain overview & map. This domain covers 6 topics: how data centers move waste heat off the chip and out of the building — from legacy air through direct-to-chip and immersion liquid cooling, the facility water loop that rejects the heat, and the water-sustainability tradeoffs that result.

## The thread

Cooling is a heat-transport problem that gets harder as chips get hotter. The natural starting point is **air cooling** (D08.01) — CRAC/CRAH units, raised floors, hot/cold aisles, containment, and economizers — the method that served data centers for 40 years and still handles everything up to roughly 20 kW per rack. But modern AI accelerators (700 W–1,000+ W per chip, 120–140 kW per rack) blow past what air can physically move, which is the argument made in **Why Liquid Cooling** (D08.06): water carries ~3,200× more heat per unit volume than air, so above ~50 kW liquid stops being optional. That motivation note frames a density ladder that the next two topics fill in.

From there the domain walks up the liquid-cooling stack by density. **Direct-to-Chip** (D08.02) places cold plates on the hottest chips and pipes the heat to a Coolant Distribution Unit — the production standard for 100–175 kW racks, capturing 70–85% of rack heat while the rest stays air-cooled (a hybrid in practice). **Immersion Cooling** (D08.03) submerges whole boards in dielectric fluid (single- or two-phase) for the highest densities and lowest PUE. All of these in-rack methods ultimately hand their heat to the **Facility Loop** (D08.04) — chillers, condenser water, cooling towers, waterside economizers, and the CDUs that bridge technology and facility water. Because most heat rejection still relies on evaporation, **Water Sustainability** (D08.05) closes the loop: WUE vs PUE tradeoffs, the three scopes of water use, and why "air cooled" and "water cooled" can both consume water depending on where you draw the accounting boundary.

## Topics

- [[D08.01 Air Cooling]] — CRAC vs CRAH, raised-floor plenums, hot/cold-aisle containment, ASHRAE thermal guidelines, and economizers; the legacy method good to ~20 kW/rack.
- [[D08.02 Direct-to-Chip (DTC) Liquid Cooling]] — cold plates, quick disconnects, rack manifolds, and CDUs (L2L/L2A/L2R); single- vs two-phase DTC; the dominant AI-rack cooling solution for 100–175 kW.
- [[D08.03 Immersion Cooling]] — submerging boards in dielectric fluid; single-phase (1PIC) vs two-phase (2PIC) boiling, tank forms, fluid families, and PFAS/regulatory tradeoffs for the highest densities.
- [[D08.04 Facility Loop]] — the chilled-water/condenser-water plumbing that rejects heat to atmosphere; primary/secondary loops, VFD pumps, waterside (free) economizers, cooling towers, and PUE/WUE.
- [[D08.05 Water Sustainability]] — the WUE metric, the WUE↔PUE tradeoff, evaporation/blowdown/drift losses, the three scopes of water use, and the "moves outside the accounting boundary" problem.
- [[D08.06 Why Liquid Cooling]] — the physics and density thresholds that make liquid mandatory above ~50 kW/rack; a map of air → RDHx → DTC → immersion with cost and coolant comparisons.

## Connections to other domains

- [[D01.04 Power & Heat Basics]] — the device-physics origin of the heat this domain removes: dynamic/static power, thermal density, and why nearly all electrical power becomes heat.
- [[D07.07 Datacenter Power Chain]] — power in and heat out are the same energy; the power chain sets the kW that cooling must reject and shares the facility energy budget measured by PUE.
- [[D07.08 Backup Power & Efficiency]] — PUE and efficiency metrics overlap directly with cooling's large share of total facility energy.
- [[D06.01 Racks & Rack-Scale]] — rack-level power density (e.g. GB200 NVL72 at 120–140 kW) is exactly what drives the air-to-liquid transition described here.
- [[D05.05 Board Power Delivery]] — chip TDP and board-level power delivery define the per-chip heat load that cold plates and immersion fluids must carry away.
- [[D03.02 HBM & Memory Stacking]] — stacked memory and dense packaging concentrate heat, raising the thermal challenge that direct-to-chip and immersion cooling address.
- [[D09.01 Datacenter Anatomy]] — cooling is one of the core facility systems; the mechanical/thermal layout integrates with the facility loop and heat-rejection plant.
- [[D09.05 Data Center Site Selection]] — climate (wet-bulb temperature) and water availability directly determine economizer hours and the water-sustainability tradeoffs in D08.05.
