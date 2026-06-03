# Contradictions Ledger

Cross-source conflicts flagged during the **VERIFY** step. Each entry records the claim,
the disagreeing sources (by doc id), and resolution status — so we reconcile a handful of
conflicts instead of re-reading the whole corpus.

Format:
```
## <topic id> — <short claim>
- Source A (doc-xxxxxxxx) says: ...
- Source B (doc-yyyyyyyy) says: ...
- Resolution: [unresolved | A correct | B correct | both-contextual] — note
```

## D01.02 — VERIFY clearance (no internal contradictions)
- No internal contradictions found within _topic.md. Specifically checked and cleared: (1) switch-speed 'trillionths' (S0/S1) vs 'picoseconds' (S8) - equivalent; (2) body-effect equation V_TN=V_T0+gamma(...) stated identically in S4 (line 135) and S9 (line 298); (3) MOSFET first-built date '1959/1960 Atalla & Kahng' consistent across S11; (4) FinFET '1999 / used below ~20 nm' consistent between S10 (lines 348-350) and S11 (line 386); (5) transistor-scale '22 nm ~ 50 atoms' consistent S1 (line 40) with itself; (6) region table inequalities (S5) consistent with the equation boundary V_DSAT=V_GS-V_T (S9). NOTE: the only inaccuracy is the Electronics-Tutorials terminology-reversal attribution, but that is shared with (inherited from) the digest, so it is not a topic-internal contradiction.

## D01.01 — Si band gap rounding: 1.12 eV (Hu/topic) vs 1.11 eV (HyperPhysics)
- Source A (b1-chenming-hu-ch1-3.md / _topic.md) says: Si band gap = 1.12 eV
- Source B (b4-hyperphysics-band-gaps.md) says: Si band gap = 1.11 eV
- Resolution: both-contextual — rounding difference (~0.01 eV, <1%); Hu's 1.12 eV is the standard room-temperature value used in device physics. No action required on _topic.md.

## D01.01 — GaAs band gap rounding: 1.42 eV (Hu/topic) vs 1.43 eV (HyperPhysics)
- Source A (b1-chenming-hu-ch1-3.md / _topic.md) says: GaAs band gap = 1.42 eV
- Source B (b4-hyperphysics-band-gaps.md) says: GaAs band gap = 1.43 eV
- Resolution: both-contextual — rounding difference (~0.01 eV, <1%); 1.42 eV is the standard value. No action required on _topic.md.

## D01.01 — Diamond band gap: ~6.0 eV (topic line 46, citing Hu) vs 5.5 eV (HyperPhysics) vs 5.4 eV (topic line 48, citing LibreTexts)
- Source A (_topic.md line 46 band gap table, citing b1-chenming-hu-ch1-3.md) says: Diamond ~6.0 eV
- Source B (b4-hyperphysics-band-gaps.md) says: Diamond 5.5 eV
- Source C (_topic.md line 48 band gap trends, citing b2-libretexts-band-gaps-doping.md) says: C = 5.4 eV
- Resolution: unresolved — 5.47–5.5 eV at 300 K is the commonly accepted indirect-gap value; 6.0 eV may refer to the direct gap or a different reference. _topic.md should reconcile these two internal values (5.4 eV and ~6.0 eV appear in the same document without explanation) and add a note clarifying direct vs indirect gap.

## D01.01 — Ge built-in potential: digest compression artifact (not a true contradiction)
- Source A (_topic.md) says: Ge built-in potential ~0.3–0.35 V
- Source B (digest, compressed summary) says: ~0.3 V
- Resolution: A correct — digest over-compressed the range to a single value. _topic.md value is correct; no change needed.

## D01.03 — JK flip-flop notation difference (not a contradiction)
- Source A (_topic.md) uses: NOT(K) notation
- Source B (shard-001.md) uses: K' notation
- Resolution: both-contextual — mathematically identical; notation difference only. No action required.

## D01.03 — Whirlwind I ALU circuit count: digest-internal inconsistency (not a _topic.md contradiction)
- Source A (digest facts table §2) says: Whirlwind I has 16 parallel single-bit ALU circuits
- Source B (digest narrative §1.15) omits the '16' count entirely
- Resolution: both-contextual — digest-internal inconsistency only; _topic.md correctly includes '16'. No action required on _topic.md.

## D01.04 — Dennard scaling paper: power density scaling interpretation
- Source A (b4-dennard-mosfet-scaling.md line 47, scaling table) says: power density scales as 1/k (decreasing at constant frequency)
- Source B (b4-dennard-mosfet-scaling.md line 146, Key Equations summary) says: P/Area = const (doesn't increase)
- Resolution: both-contextual — not contradictory when read carefully: line 47 is at fixed frequency, line 146 is at scaled frequency. The raw file does not make this distinction explicit. _topic.md table value of 'constant' reflects the standard Dennard interpretation (scaled frequency scenario) and is correct.

## D01.04 — ASIC energy efficiency: digest wording vs fact table (not a contradiction)
- Source A (digest §1.6 narrative) says: ASICs are 'roughly 3 orders of magnitude more energy-efficient'
- Source B (digest fact #18) says: ~1000x
- Resolution: both-contextual — equivalent values (10^3 = 1000); two phrasings of the same figure. _topic.md resolves cleanly as '1000x'. No conflict.

## D01.04 — Dark Silicon placement: structural difference (not a contradiction)
- Source A (digest §1.6 Power Wall) places Dark Silicon as a subordinate bullet under Power Wall
- Source B (_topic.md §3.5) elevates Dark Silicon to its own section at the Advanced level
- Resolution: both-contextual — structural/organizational difference; content is consistent between the two.

## D01.04 — Power gating restoration time: omission in _topic.md (not a contradiction)
- Source A (digest §4 Advanced Level note) says: power gating costs '10–100 µs to restore' state
- Source B (_topic.md §2.8 strategy table) says: 'Disconnect supply/ground; state lost' with no restoration time figure
- Resolution: unresolved — omission rather than contradiction, but _topic.md could mislead a student into thinking power gating has no re-enable cost. Recommend adding restoration time note.

## D01.05 — VERIFY clearance (no direct internal contradictions)
- No direct internal contradictions found between _topic.md and shard-001.md. All numbers consistent across both documents (K-factor scaling table, 1.2nm oxide at 65nm, 30% leakage at 90nm, 53 GHz ITRS 2018 projection, IBM 5nm 40%/75% claim, Samsung SF3E 2022, EUV 13.5nm 2019, 2040-2045 2D materials).

## D01.05 — FinFET leakage description: minor wording tension (not a contradiction)
- Source A (shard-001.md) says: FinFET fin's 'single side' exposed allows leakage (implies tri-gate wraps three sides, leaving one bottom side exposed)
- Source B (_topic.md line 90) says: 'wraps around three sides'; line 115 repeats 'single exposed side' for leakage explanation
- Resolution: both-contextual — consistent; the shard description is shorthand for the same geometry. No action required.

## D01.05 — 1974-2006 feature size shrink endpoint: minor rounding (~100nm vs sub-100nm)
- Source A (_topic.md line 208 Key Numbers table) says: 1974–2006 linear feature size shrink ~50x (5µm to ~100nm)
- Source B (shard-001.md line 151) says: from 5µm (1974) to sub-100nm (2006): ~50x
- Resolution: both-contextual — very minor rounding difference; '~100nm' vs 'sub-100nm' are near-equivalent for the stated ~50x ratio. No substantive contradiction.


## D07.06 — BESS Charging Efficiency vs Round-Trip Efficiency

- **b20-cummins-bess.md** states: "battery charging is NOT free. Typically, the recharge process is around 70–75% efficient. This means for 100 units of excess power available from the grid, the battery stack will uptake 70–75%."
- **b15-htse-large-scale-bess.md** states system-level RTE of ~90%; cell-level RTE of 96.5% (CATL 3rd-gen LFP).
- **Assessment**: Cummins' 70–75% figure appears to conflate charging losses with total system losses (including PCS conversion, transformer, cooling, BMS parasitic loads) or may refer to older/less efficient chemistries. Modern LFP cell-level coulombic efficiency is >99%; system RTE of 85–92% is the industry consensus (BNEF, HTSE, IEEE). The Cummins figure is likely misleading or outdated. Resolved in _topic.md by citing the ~90% system RTE from b15 (more authoritative, more recent).
- **Date logged**: 2026-05-31


## D09.03 — UPS efficiency at 80% load: 94% (_topic.md) vs 93% (raw source)
- Source A (_topic.md line 213) says: "efficiency rose from 87% to 94% (UPS most efficient at ~80% load)"
- Source B (b21-inductive-automation-dcim-webinar.md, lines 436-437) says: "if you go to an 80% load, you can say you will run up to 93%"
- Resolution: B correct — raw transcript clearly states 93%. The _topic.md rounds up by 1 percentage point. Minor numerical inaccuracy; recommend correcting _topic.md to 93%.


## D10.02 — GSP Processor Architecture (RISC-V vs ARM)

- **Claim A** (b12-nvidia-open-kernel-source-analysis.md): "GPU System Processor (GSP) is a RISC-V core on the GPU running the Resource Manager firmware" — from source code analysis of v580.95.05
- **Claim B** (b17-edera-gpu-security-stack.md, b18-nvidia-gsp-firmware.md): "dedicated ARM core with its own firmware"
- **Resolution**: b12 is more authoritative (direct source code analysis). NVIDIA's GSP uses a RISC-V-based microcontroller (evolved from the Falcon architecture). The "ARM" label in b17/b18 appears to be an error. _topic.md uses "RISC-V" with note about discrepancy.
- **Date**: 2026-05-31


## D02.08 — cuLitho GPU count to replace 40K CPUs

- **b10-nvidia-blog-tsmc-culitho.md** (Oct 2024): "350 NVIDIA H100 Tensor Core GPU-based systems can now replace 40,000 CPU systems"
- **b11-nvidia-culitho-devpage.md** (undated product page): "500 NVIDIA Hopper GPU systems running cuLitho can do the work of 40,000 CPU systems"
- **b13-ieee-spectrum-nvidia-ilt.md** (Mar 2023, updated Mar 2024): "500 Nvidia DGX H100 computers do the work of 40,000 CPU systems"

**Assessment:** Likely reflects improved efficiency over time (2023 announcement = 500; 2024 production = 350). Not a factual contradiction but a version discrepancy. _topic.md cites both figures with their respective sources.
