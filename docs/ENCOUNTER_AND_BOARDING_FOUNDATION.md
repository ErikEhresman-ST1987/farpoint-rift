# Encounter and Boarding Foundation
v0.1 — 2026-11-29
Companion to PLAYER_EXPERIENCE_FOUNDATION.md, UNIVERSE_CONSTRUCTION_FOUNDATION.md, INITIAL_UNIVERSE_SCOPE.md and STORY_CONTENT_ARCHITECTURE.md.

## Agreed direction
Travel is an opportunity for unexpected adventures, not merely movement between predefined missions. Distress signals, boarding other vessels, pirates and assorted dangers are part of the core experience. Exploration and helping others remain central. Player interactions remain text, conversation, investigation and decisions, supported by modular graphics and short outcome animations. No lethal player weapons; defensive ship systems and nonlethal personal stunners are permitted. Genuine danger and varied mission failure consequences are required.

## Expandable encounter library
Keep ordinary encounter content separate from core engine code. Three categories:
- Reusable: parameterized situations with different compatible ships, NPCs, conditions and circumstances.
- Unique: handcrafted one-time adventures.
- Continuing: encounters involving persistent characters, vessels or unresolved events.
Candidate pool: distress signals, medical emergencies, disabled freighters, abandoned ships, missing vessels, pirate interception, deceptive distress signals, escape pods, unknown transmissions, scientific discoveries, environmental hazards, traveling merchants, familiar vessels, passenger emergencies and unidentified wreckage.
Encounter definitions should support contextual eligibility, location, participants, conditions, choices, outcomes and links to authored stories. The engine resolves validated actions and persists consequences; Inkjs is the favored narrative integration candidate pending research. Avoid arbitrary executable content. Ordinary additions should not require engine changes. Stable IDs and save compatibility are essential. Encounter frequency, cooldowns, weighting, time rules and exact schema remain open. Do not make every journey an interruption or every distress signal a trap.

## Boarding and interior exploration
Boarding other vessels is a meaningful adventure activity. Reuse the existing decision-driven interaction model: select a location, investigate, converse, consult crew and decide. No manual walking or reflex-based combat required. Candidate modular interior graphics pool: airlocks, bridges, engineering, cargo holds, crew quarters, medical bays, laboratories, passenger lounges, maintenance bays and security offices. Reusable rooms and schematic connections can also support stations, settlements and abandoned facilities. Exact layout and graphics presentation remain open.
Example encounter: detect distress -> scan or communicate -> decide whether to approach, board, summon assistance or continue -> investigate damage and survivors -> assist, repair, evacuate or respond to danger -> resolve consequences. This is illustrative, not a fixed mission script.

## Danger and persistent consequences
Pirates may seek cargo or disable propulsion rather than simply destroy a vessel. Possible responses include withdrawal, negotiation, surrendering cargo, requesting assistance and nonlethal defensive action. Equipment, crew expertise, information, resources and prior choices should influence options and outcomes. Possible consequences include damage, lost cargo, injuries, depleted supplies, stranded vessels, failed rescues, damaged relationships and unresolved emergencies. Failure may open later rescue or recovery opportunities; do not guarantee success. Helping others should generally be rewarding without removing uncertainty. Preserve recurring vessel and NPC identities and histories.

## Initial universe density refinement
Approximately twelve initial playable systems, with roughly six developed systems containing multiple planets and stations, and six sparsely developed or unexplored frontier systems. Frontier systems may have a single outpost, an unexplored planet, anomalies or no station. Expansion to 20–30 systems remains the longer-term direction. This refines INITIAL_UNIVERSE_SCOPE.md; exact counts, names, topology and individual system roles are not fixed. Frontier locations may develop through authored events, player assistance or independent world changes; exact time and progression mechanics remain open.

## Verification and boundaries
Before implementation, inspect existing Farpoint Rift, Little Field Farm Ink integration and reusable graphics/module foundations. Proposed tests: contextual encounter selection, boarding navigation, meaningful choice eligibility, varied failure outcomes, persistent recurring vessels/NPCs, new encounter content added to an existing save, and mobile graphics performance. No implementation authorized by this design record; no code or assets changed. Exact encounter rules, interior layout, time mechanics, content quantities and technical architecture remain subject to approval.
