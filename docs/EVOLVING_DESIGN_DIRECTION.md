# Farpoint Rift — Evolving Design Direction
Version 0.1 | 2026-11-29 | Brainstorming record, not implementation authorization

## Purpose and authority
Continue Farpoint Rift in this repository. This is an evolution of the existing game, not a replacement fictional universe or a new project. Preserve established lore, species, cultures, locations and narrative material unless the human explicitly revises them. Read existing project documentation before implementation. This document records the new creative direction; it does not silently supersede approved technical decisions or authorize code changes. Where earlier technical plans conflict, bring the conflict to the human for resolution.

Status vocabulary: AGREED = endorsed direction; PROPOSED = candidate mechanics; RESEARCH = requires evidence/testing; OPEN = undecided. Examples are illustrative, not canonical lore.

## 1. Creative identity — AGREED
A personal, noncombat, story-driven space-frontier adventure. The player personally undertakes adventures as an independent starship captain, not primarily a manager dispatching others. The ship is home; the crew are independent people; the universe is a community. Who you know matters alongside what you own.
Inspirations: Galaxy on Fire 2 for independent travel, ships and commerce; Halcyon 6 for presentation and character interaction; Idle World for lightweight graphics, modular personnel and interface lessons; original Farpoint Rift for handcrafted locations, rescue, exploration and episodic storytelling. Knight Rider/Tracker-style personal adventures remain useful tonal references.
Prioritize adventure over grinding, relationships over statistics, discovery over checklists, freedom over urgency, depth over scale, atmosphere over graphical complexity and continuity over completion. The player is the protagonist of their story, not the center of everyone else's universe.

## 2. Navigation — AGREED direction
Hybrid navigation: destination-based interstellar travel through rift connections; interactive 2D navigation within individual systems. Explore planets, stations, asteroid fields, signals and anomalies. Local movement and scanning should enable discovery rather than only selecting known destinations.
PROPOSED: transit encounters, communications, sensor ranges, docking and hidden points of interest. Exact movement controls, fuel, timing, map scale and system count remain OPEN. Favor handcrafted systems over procedural world generation.

## 3. Adventures and story architecture
AGREED: many small story arcs and larger interconnected arcs; NPC interactions are central. Handcrafted stories with persistent consequences. Everyday activities can unexpectedly introduce larger adventures. No need for a final victory condition.
PROPOSED layers: independent missions (delivery, repair, transport); self-contained episodes; recurring character arcs; season-scale mysteries; personal captain and crew stories. Stories can be discovered through conversations, incoming messages, exploration and commercial activities, not solely mission boards.
PROPOSED reusable actions: travel, scan, communicate, investigate, repair, trade, transport, explore, rescue, research, negotiate, salvage. Missions should require meaningful gameplay, not merely reading dialogue and selecting responses. Example: speak with a research director, acquire scanning capability, travel, locate a missing vessel, consult specialists, rescue and report.
RESEARCH: separate authored content (characters, dialogue, locations, mission conditions and consequences) from reusable gameplay logic so new episodes can be added without rewriting the engine. Exact content schema, branching and tooling are OPEN.

## 4. NPCs and relationships — AGREED direction
Use a reusable modular character pool inspired by Idle World personnel. Assemble species-appropriate heads, skin colors, antennae, ears, crests, eyes, clothing, accessories and other features. Preserve identity and appearance across encounters. Character graphics can evolve when roles or circumstances change.
NPC interaction is a primary activity. Characters have lives, occupations, ambitions and histories; not every conversation must yield a mission. Familiar faces should make revisiting locations rewarding.
PROPOSED population categories: deliberately authored story characters, persistent local residents, encounter characters assembled from the pool. Encounter characters may become recurring contacts. Modular population graphics do not imply procedurally generated stories.
PROPOSED unified character record: stable ID, name, species, appearance configuration, occupation, location, abilities, personality, ambitions, affiliation, relationships, shared history and story state. Persist meaningful state rather than simulate every detail of life.
PROPOSED progression: personal relationships, professional reputation and regional reputation. Prefer meaningful experiences and descriptive states (stranger, acquaintance, familiar, trusted, friend) over visible friendship points or repeatable dialogue grinding. Exact mechanics and thresholds OPEN.

## 5. Persistent evolving universe — AGREED
Revisiting familiar places should itself be discovery. People relocate, businesses expand, settlements prosper or encounter difficulties, facilities open and new opportunities emerge. Some changes follow player actions; others happen independently.
PROPOSED three layers: player-driven consequences, authored story-driven changes, lightweight background evolution. Prefer persistent world states and conditional events over a full civilization simulation. Example: a struggling mining settlement recovers after a supply arrangement, expands, then uncovers a new scientific mystery. Modular graphics can show the changes.
PROPOSED Captain's Journal: meaningful personal history of people, discoveries, adventures and location changes, beyond a conventional mission log. Time model and background-event triggers OPEN; do not assume offline timers or irreversible missed stories.

## 6. Ship and crew — AGREED
The ship is home. Allow acquisition of new ships, but derive much of functional capability from upgrades rather than ship replacement alone. Keep crew very limited, with distinct functional roles. Recruit new people encountered during adventures. Crew can voluntarily leave, be dismissed, or be helped into new opportunities. Former crew can become helpful persistent NPCs; their stories continue outside the ship.
PROPOSED ship archetypes: courier, utility, exploration, freighter, expedition. Different strengths and tradeoffs rather than a strict linear ladder.
PROPOSED capability upgrades: sensors, laboratory, tractor system, engineering workshop, environmental shielding, medical facility, cargo modules, probes, rift drive, communications. Upgrades may unlock new actions or access and visibly change ship appearance.
PROPOSED crew roles: engineer, science specialist, operations specialist, medical specialist. Exact number, slots, vacancies, initial crew and recruitment conditions OPEN. Equipment provides capabilities; personnel provide expertise. Local specialists or contacts may provide alternatives to onboard staff.
PROPOSED lifecycle: meet NPC -> develop relationship -> recruit -> shared adventures and development -> leave/dismiss/assist into opportunity -> persistent independent NPC -> possible later reunion or recruitment. Use one underlying character system rather than duplicating identities. Example: recruit a young mechanic, help them gain experience, introduce them to a station manager, then revisit their thriving repair business. Departures can be positive story outcomes, not just penalties. Avoid arbitrary punitive departures; exact conditions OPEN.

## 7. Economy and progression — PROPOSED
Credits, contracts, trade, mining, salvage, research, ship upgrades and possibly investments support adventures rather than dominate them. Equipment and relationships unlock opportunities. Allow the player to change activities without restarting; emergent professional identity rather than fixed character classes is a candidate. Economic balance, passive income, operating costs and progression gates remain OPEN.

## 8. Modular Graphics Architecture — AGREED research direction
Extend the Idle World personnel approach across the entire visual universe. Create a reusable graphical vocabulary, then configure objects directly in game data/code. CSS and SVG are the preferred methods to investigate. Avoid requiring the human to manually create every asset or build a new graphics editor. Use Sprite Factory selectively for artwork that benefits from it.
Component families:
- NPCs: faces, species traits, skin, hair, clothing, accessories.
- Ships: hulls, cockpits, engines, wings, cargo and sensor modules, markings.
- Stations: cores, docking arms, rings, habitation, industrial modules, solar arrays, antennas.
- Planets: terrain masks/patterns, oceans, clouds, atmosphere, rings, lighting.
- Nebulae: layered gradients, dust, gas and star fields.
- Asteroids: rock silhouettes, surface details, mineral deposits.
- Settlements/interiors: buildings, roads, landing pads, vegetation, consoles, walls, windows, furnishings and lights.
- Phenomena: rifts, anomalies, energy fields and scanner effects.
PROPOSED implementation: SVG structure, reusable definitions/symbols, standardized viewBoxes and attachment anchors, CSS variables for palettes and CSS transforms/opacity for limited motion. Stable configurations and IDs; validate compatible parts and preserve deterministic appearances. Maintain consistent lighting, outlines, scale and visual language. Prefer hand-selected configurations for authored locations and characters. WebP fallback for complex scenery or distinctive artwork.
Illustrative ship configuration: hull=courier, engine=dual, module=science, palette=blue_gray, markings=civilian. Planet: type=terrestrial, terrain=continental_03, ocean/land palette, clouds=true, atmosphere=blue, rings=false. These are examples, not approved schemas.
Visual state should reflect gameplay where useful: installed engines/sensors, changed clothing, expanded stations, growing settlements, disabled lights and newly discovered anomalies.
RESEARCH: SVG/CSS can be lightweight, but file size does not guarantee rendering performance. Prior demonstrations were conceptual, not benchmarks. Limit DOM complexity, simultaneous animations, blur/turbulence filters and offscreen rendering; reuse definitions; consider raster caching or WebP where advantageous. Measure actual transfer/storage, render time, memory, animation smoothness and touch responsiveness on iPhone/iPad, including offline use. No fixed performance claims or asset-size budgets are approved yet.

## 9. Interface and time — PROPOSED / OPEN
Candidate areas: Bridge (home, communications, current location), Navigation, Missions, Contacts, Ship, Market; journal may be integrated. Mobile-first touch interface. Use atmosphere and limited animation rather than complex flight simulation. Layout and section count not finalized.
Time choices: accelerated real-time, action-based or hybrid. Candidate hybrid: adventures wait for player while selected repairs, research or manufacturing progress during absence. Not approved; do not turn this into an idle game by default.

## 10. Development approach and reconciliation
Human-directed, incremental, mobile-first, offline-first, local ownership and function-first. Reuse proven modules before inventing replacements. Read Idle World graphics/personnel implementation, Sprite Factory graphics research and module-library foundations before selecting implementation. Check existing Farpoint Rift lore and technical foundation.
Current README at documentation time describes JavaScript/Vite/PixiJS v8, a synthetic scene-placement fixture and pending scene export/device verification. The revised graphics direction may change the role of PixiJS and the Workshop scene pipeline. Do not remove or replace these without a separate design decision. No production graphics reuse or device benchmark has been verified in this brainstorming session.
Suggested research sequence (not an approved increment plan): inventory existing foundations; prototype modular NPC, ship, station and planetary rendering; verify visual quality and device performance; reconcile rendering/navigation architecture; prototype one complete character-driven adventure and persistence; expand only after verification.
Keep implementation and story data separate where practical. Use explicit verification gates and human approval before major changes. Preserve existing work. Do not infer capabilities from other repositories without inspection.

## 11. Open questions for continued brainstorming
- Time progression, travel controls and background world evolution.
- Initial ship, starting crew, role limits and recruitment/departure rules.
- Upgrade slots, ship ownership, operating costs and economic balance.
- Relationship/reputation rules and how dialogue unlocks opportunities.
- Mission content format, journal, branching and persistent world-state model.
- Initial playable region, starting story and canonical lore reconciliation.
- Visual style standards, component compatibility, rendering technology and performance budgets.
- Scope of first playable vertical slice and development sequence.

This is a living design record. Update it as the human makes decisions. Do not mistake illustrative names, UI sketches, example numbers or suggested mechanics for approved specifications.
