---
title: "D09 — The Facility"
domain: D09
type: overview
layer: facility
topic_count: 6
tags: [ai-stack, facility, overview, moc]
---

# D09 — The Facility

> Domain overview & map. This domain covers 6 topics: the data center building itself — its physical anatomy, redundancy engineering, life-safety and control systems, security, where to site it, and how hyperscalers build it at gigawatt scale.

## The thread

This domain zooms out from the rack and the cooling loop to the whole building that wraps around them. It starts with **anatomy** — the white-space/gray-space split, the meet-me room, the power chain from utility HV down to the rack PDU, hot/cold aisles, and PUE — so you have a mental model of every room and what lives in it. From there, **redundancy tiers** add the reliability dimension: how N+1, 2N, and 2N+1 notation and the Uptime Institute Tier I–IV system turn a pile of equipment into a facility that stays up while components fail or get serviced. **Fire, structural & BMS/DCIM** then covers the engineering disciplines that keep the building safe and observable — very-early aspirating smoke detection, clean-agent suppression, floors and foundations rated for tonne-scale racks, and the management platforms that watch power, cooling, and access from one screen.

The remaining three topics move from "how the building works" to "how the building exists in the world." **Security** layers concentric physical defenses (perimeter → mantrap → cage → rack) onto the anatomy, extending defense-in-depth down to the access-control protocol. **Site selection** explains the power-first paradigm now driving *where* these facilities can even be built, given multi-year grid interconnection queues and water constraints. Finally, **hyperscale & modular** shows how the largest operators industrialize all of the above — pushing reliability into software, achieving PUE near 1.1, and shipping factory-built modules instead of stick-building on site.

## Topics

- [[D09.01 Datacenter Anatomy]] — the physical building: white space vs. gray space, meet-me rooms, the power distribution chain, hot/cold aisle layout, PUE, and the functional zones of a facility.
- [[D09.02 Redundancy Tiers]] — N+1 / 2N / 2N+1 redundancy notation and the Uptime Institute Tier I–IV classification that defines concurrent maintainability and fault tolerance.
- [[D09.03 Fire Protection, Structural Engineering & BMS - DCIM]] — aspirating/VESDA smoke detection, clean-agent suppression, floors and foundations engineered for heavy racks, and BMS/DCIM control and monitoring platforms.
- [[D09.04 Data Center Security]] — defense-in-depth physical security: the eight-layer model, mantraps, PACS architecture, Wiegand vs. OSDP, and how hyperscalers control physical access.
- [[D09.05 Data Center Site Selection]] — the power-first siting paradigm, the interconnection-queue crisis, water and land impacts, and the geographic winners and losers of the AI buildout.
- [[D09.06 Hyperscale & Modular Data Centers]] — hyperscale architecture (compute/storage/network/geo pillars), software-defined resilience, sub-1.2 PUE, and factory-built modular construction.

## Connections to other domains

- [[D07.07 Datacenter Power Chain]] — the facility's power distribution chain (substation → switchgear → UPS → PDU) detailed end-to-end; D09.01 introduces it at the building level.
- [[D07.08 Backup Power & Efficiency]] — generators, ATS, and PUE that underpin both redundancy tiers (D09.02) and hyperscale efficiency (D09.06).
- [[D08.04 Facility Loop]] — the building-scale cooling plant (chillers, CDUs, cooling towers) that the facility houses in gray space and that BMS/DCIM controls.
- [[D08.05 Water Sustainability]] — water consumption for cooling, a primary site-selection constraint covered in D09.05.
- [[D06.01 Racks & Rack-Scale]] — the racks and rack-scale systems that the data hall (white space) is built to power, cool, and structurally support.
- [[D13.07 Autoscaling & Multi-Region Inference]] — the Regions/Availability-Zones model from D09.06 is the physical substrate for multi-region serving and failover.
- [[D02.11 Semiconductor Fab Facility]] — a parallel "facility" discipline (cleanrooms, utilities, redundancy) for the buildings that make chips, contrasting with the buildings that run them.
- [[D14.02 AI Infrastructure Economics]] — the capex, TCO, and buildout numbers that drive tier choices, modular adoption, and site economics.
