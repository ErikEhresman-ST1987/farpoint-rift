# P03 — Independent adventures
2026-12-03 | Proposed design; no implementation authorization.
Baseline P02e accepted: 167/167 CI, 11/11 iPad. Preserve campaign and opening archive.
## Objective
Allow independent, optional authored adventures discovered through contextual encounters, communications and physical locations. Decisions, dialogue and consequences drive play; no direct piloting or tactical combat.
## Evidence and constraints
STORY-REGISTER.md v0.3 currently registers only FR-S001 An Old Favor as approved and verified. Additional OmniQuest stories are being prepared separately; do not invent their scripts, canon or integration requirements. Existing continuation reducer rejects opening actions after archive and routes travel/facility actions; state.prepare owns validation, atomic revision and duplicate receipts. Reuse this owner, not a parallel save system. Existing Ink opening is evidence of a working narrative format, not a mandate that every future story use identical structure.
## Proposed architecture
Stable story IDs and versioned authored definitions; optional continuation adventure state compatible with old saves; validated start/choice/completion actions; explicit permitted effects on credits, cargo, contacts and objectives only when required and approved. Availability based on authored prerequisites and location; no forced next mission. Keep historical opening untouched. Persist current node, decisions and outcomes; no rewards twice. Journal view derived from state, not a second authority. Travel remains available unless a specific approved scene requires restriction. No real-time deadlines.
## Increment gates
P03a: inspect first approved independent story and other available batch scripts, map beats to existing capabilities and missing requirements; choose minimal representative story and define precise state/effect contracts. No implementation before story and design approval.
P03b: implement minimal reusable adventure runtime and one complete approved story, including discovery, dialogue, choices, completion, persistence and actual required effects. Reuse Ink where suitable; decide after script review.
P03c: integrate remaining approved stories in small batches; extend only for demonstrated requirements. Review graphics capability docs before any graphics integration; use G05/G06 selectively where justified.
P03d: integrated regression and device verification, narrative branch coverage, duplicate rewards, interrupted/reopened adventure, invalid/stale choices, existing saves, optional participation, travel and services unchanged.
## Exclusions and open decisions
No speculative quest engine, procedural story generation, new economy, crew system or intersystem travel. Concurrency of active adventures, exact journal placement, trigger rules, deadlines and reward effects depend on approved scripts. No new Workshop workflows. Backup/restore and PWA remain deferred. Reduced-motion device check outstanding. First independent story not yet selected or available in current register. Human approval required before implementation.
