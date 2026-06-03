---
title: "D07 — Power & Energy"
domain: D07
type: overview
layer: facility
topic_count: 8
tags: [ai-stack, power-energy, overview, moc]
---

# D07 — Power & Energy

> Domain overview & map. This domain covers 8 topics: how electricity is generated, delivered over the grid, and converted down through the datacenter power chain to feed power-hungry AI servers — plus the backup and efficiency systems that keep it all running.

## The thread

Power for an AI datacenter starts with a physical principle and ends at the silicon. The chain begins with **electromagnetic induction** (D07.02) — the Faraday's-law mechanism by which a spinning rotor in a magnetic field makes AC electricity. Almost every generator in the world is just a prime mover spinning that rotor, so the next topics are the prime movers: **steam turbines** (D07.03) running the Rankine cycle, **gas turbines** (D07.04) running the Brayton cycle, **nuclear reactors and SMRs** (D07.05) that boil water to feed a steam turbine, and **renewables and storage** (D07.06) that either induce current differently (wind) or skip the turbine entirely (solar PV) while storage smooths their intermittency. All of these feed **the grid** (D07.01), the continent-scale machine that balances generation against demand instant-by-instant and ships bulk power at high voltage to minimize I²R losses.

Once that power reaches the facility, the second half of the domain takes over. The **datacenter power chain** (D07.07) steps utility voltage down through switchgear, UPS, and PDUs until it arrives at the server's VRMs at 1–3 V. Finally, **backup power & efficiency** (D07.08) covers the UPS/generator/ATS layers that guarantee the IT load never blinks, and the PUE metric that measures how much of the drawn power actually reaches the chips. The order is causal: physics → prime movers → grid → in-building distribution → resilience and efficiency.

## Topics

- [[D07.01 The Grid]] — the generation/transmission/distribution network, why high voltage cuts losses, the US interconnections, and how grid frequency signals real-time supply/demand balance.
- [[D07.02 Electromagnetic Induction]] — Faraday's and Lenz's laws, motional vs. transformer EMF, and how alternators (synchronous generators) turn rotation into grid AC.
- [[D07.03 Steam Turbines]] — the Rankine cycle, impulse vs. reaction turbines, superheat/reheat/regeneration efficiency gains, and the Carnot limit on thermal generation.
- [[D07.04 Gas Turbines]] — the Brayton cycle, simple vs. combined cycle (HRSG), pressure-ratio efficiency, and fast-start peaker plants relevant to datacenter on-site generation.
- [[D07.05 Nuclear & SMRs]] — fission chain reactions, PWR vs. BWR designs, reactor control and k_eff, high capacity factor, and small modular reactors as a low-carbon AI power source.
- [[D07.06 Renewables & Energy Storage]] — wind aerodynamics and the Betz limit, solar PV and inverters/MPPT, plus pumped-hydro and battery storage that buffer intermittent supply.
- [[D07.07 Datacenter Power Chain]] — the full Utility→Transformer→Switchgear→UPS→PDU→Rack→Server path, voltage step-downs, 2N redundancy, and the move toward 800 V HVDC.
- [[D07.08 Backup Power & Efficiency]] — UPS topologies, generators and ATS, N/N+1/2N redundancy tiers, ECO/eConversion modes, and PUE as the datacenter efficiency metric.

## Connections to other domains

- [[D01.04 Power & Heat Basics]] — the device-level physics of where power goes (dynamic/static power, I²R) that this domain delivers at facility scale.
- [[D05.05 Board Power Delivery]] — the continuation of the power chain past the rack PDU, stepping 12 V down through VRMs to the 1–3 V the chip actually consumes.
- [[D06.01 Racks & Rack-Scale]] — rack-scale power density (tens to hundreds of kW per rack) is what drives the high-voltage and 800 V HVDC choices in the power chain.
- [[D08 — Cooling]] — power and cooling are the two facility utilities; nearly all electrical energy delivered here becomes heat the cooling domain must remove.
- [[D08.05 Water Sustainability]] — thermal generation (steam/nuclear) and datacenter cooling both consume water, tying the energy and water footprints together.
- [[D09.01 Datacenter Anatomy]] — situates the substation, UPS rooms, and generator yard within the overall facility layout.
- [[D09.02 Redundancy Tiers]] — the Uptime Institute tier model builds directly on the N/N+1/2N power-redundancy concepts introduced here.
- [[D14.02 AI Infrastructure Economics]] — power is a dominant cost and a hard scaling constraint; PUE and generation choices feed directly into datacenter TCO.
