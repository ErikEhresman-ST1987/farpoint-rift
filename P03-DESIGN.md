# P03 — Independent adventures

## Historical status — 2026-12-24
Prior narrative-led design and implementation history retained. All old storylines retired for future creative use; Goal Box v2.0 supersedes this plan. No further batch integration authorized; existing runtime/source untouched. See STORY-REGISTER.md and PROJECT-CONTINUITY.md.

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

## P03a-1 — Approved detailed design
Batch 02 narrative v1.0, ten independent nonrepeatable Avelis missions, supplied by user. Development review and four integration groups approved. First mission B02-04 The Missing Technician assigned FR-S002, runtime the-missing-technician. Entry Kestrel Mining Base mining operations; Ordan (Draketh supervisor), Sela (Sethari technician). No specified payment, equipment or crew requirement. Temporary auxiliary compartment narrative environment, no permanent room addition. Accept/decline, investigate assignment and communications failure, assist release or defer to specialists, emphasize checking facts or keep conversation light. Accepted assistance paths release Sela safely and correct misunderstanding; no criminal conspiracy. Decline must not assert rescue. Preserve opening and existing campaign. Exact Ink transcription and creative narrative approval remain distinct from technical design approval.
Approved groups: A B02-04, B02-03; B B02-05, B02-08, B02-01; C B02-02, B02-07, B02-06; D B02-09, B02-10. No player sequence requirement. Adventure Journal hides undiscovered missions and records actual outcomes. P03b-1 runtime/persistence; P03b-2 contextual discovery/interface; P03b-3 complete playable mission; P03b-4 journal and integrated verification. Use existing Ink registry and atomic state.prepare; host owns eligibility and effects. No skill system, equipment simulation, numerical relationship scores or invented rewards. Review graphics contracts before presentation integration. Remaining mission identifiers, payments, cargo, passengers, Orenna access and specialized graphics deferred to relevant gates.

## Integrated development correction — approved 2026-12-04
The human director rejected separate preview-page verification: the working game is itself the test environment. Implement and verify increments in normal gameplay; separate test environments require demonstrated necessity and prior approval. Automated regression tests remain. P03b-2 preview deployment passed 170/170 but device acceptance was not granted. Remove preview page and preview-only entry, retain reusable runtime/interface, combine P03b-2 and P03b-3 for integrated acceptance. FR-S002 narrative approval remains required before story integration. No new branch needed.

## P03b-3 approval — 2026-12-04
User explicitly approved FR-S002 The Missing Technician narrative v1.0 as written and direct gameplay implementation. Implementation and verification remain pending. No separate preview or new branch authorized.

## Approved batch production — 2026-12-04
P03b complete: P03b-3 175/175 CI and 12/12 iPad; P03b-4 181/181 CI and 6/6 iPad, both deployed, zero vulnerabilities. User approved batch workflow. Current next action P03c-1: prepare remaining nine detailed narratives from archived Batch 02 sources for joint review. See [stories/BATCH-PRODUCTION.md](stories/BATCH-PRODUCTION.md). This supersedes earlier single-story sequencing and pending P03b statements. No new mechanics or unreviewed narrative implementation authorized.
