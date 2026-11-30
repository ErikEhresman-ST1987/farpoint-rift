# Player Experience Foundation
2026-11-29 | v0.1 | Companion to EVOLVING_DESIGN_DIRECTION.md and STORY_CONTENT_ARCHITECTURE.md

## Approved creative direction
The human endorsed the decision-driven graphical adventure approach. This record refines earlier navigation and noncombat wording; it does not authorize implementation or replace existing lore.
- Exploration and helping others are major gameplay pillars: discovery, rescue, assistance, investigation, scientific exploration and meaningful relationships.
- The player personally experiences adventures as captain through text, conversation, decisions and commands, rather than reflex-based direct flight or combat controls.
- Hybrid interaction: select destinations, signals and objects on interactive maps; issue navigation commands rather than manually pilot; interact directly with ship management, equipment, cargo and crew interfaces.
- Present decisions and outcomes through lightweight modular graphics and short animated sequences where useful. No requirement for bespoke video or animation for every decision.
- Player ship may have defensive systems and crew may carry nonlethal stunners. No lethal player weapons. Hostile actors and genuine dangers exist; pirates may attempt to disable engines and steal cargo. This refines the earlier strictly noncombat wording to nonlethal frontier adventure; violence is not the primary problem-solving method.
- Mission failures must be possible, with varied consequences. Success, partial success, costly success, failure and continuing emergencies can alter subsequent stories and world state. Failure need not end the game.

## Proposed mechanics (not finalized)
Adventure cycle: discover -> investigate/consult -> decide -> engine resolves -> graphical presentation and narrative outcome -> persistent consequences.
Available choices should reflect equipment, crew expertise, relationships, resources, damage, information and circumstances. Some outcomes may be uncertain; exact probability and resolution rules remain open. Avoid arbitrary failures and purely cosmetic choices.
Candidate defensive capabilities: shields, reinforced hull, countermeasures, decoys, emergency propulsion/power, security fields and distress beacons. Threats may include pirates, environmental hazards, equipment failures and hostile individuals. Exact systems, costs, injury/loss severity and recovery rules remain open.
Candidate reusable animation templates: travel, scanning, docking, defense/escape, rescue/towing and rift transit. Render actual configured ships, locations and effects using modular SVG/CSS where practical. Short, skippable or reduced-motion presentation; suggested 2–5 seconds is illustrative, not a requirement. Animation must not determine gameplay outcomes or duplicate effects when skipped/replayed.
Candidate captain's viewscreen with changing surroundings, NPC portraits and operations displays. Layout remains open.

## Story integration research
Inkjs plus a structured registry is the favored candidate, not yet a finalized technology choice. Little Field Farm's current README, PROJECT-CONTINUITY.md and scene-rebuild/story-ink-registry.js were inspected: active Ink runtime, two three-chapter stories, objective registry, verified iPad playthrough/reload and preservation of existing farm progress. Its older catalog-only runtime is superseded. Offline story play and full backup/restore roundtrip are not specifically verified there.
Inspect the active farm compiler, registry, host integration, save compatibility tests and Story Engine Test Lab before implementing. Reuse proven patterns; do not assume direct portability. Proposed division: Ink handles narrative and branching; engine owns validated gameplay actions and authoritative world state; modular graphics presents results. Story packages remain declarative and independently extensible. Verify adding new stories to existing saves.
No code changes or device performance verification in this increment. Exact schema, engine choice, encounter resolution, timing, animation implementation and UI layout remain open. Reconcile existing technical foundation before implementation.
