# Universe Construction Foundation
v0.1 — 2026-11-29
Companion to EVOLVING_DESIGN_DIRECTION.md, STORY_CONTENT_ARCHITECTURE.md and PLAYER_EXPERIENCE_FOUNDATION.md.

## Agreed direction
Build generous, independently expandable pools of reusable graphical components and universe content definitions, sufficient to create many distinct systems, planets, moons, stations, ships, NPCs and encounters. Favor handcrafted geography and stories, modular construction, persistent identities and context-sensitive dynamic encounters. New ordinary content should not require changes to the core engine. Build pools generously, render selectively.

## Graphical pools
SVG/CSS components for stars, planet surfaces, palettes, atmospheres, clouds, rings, craters; station cores and attachments; ship hulls, engines, cockpits, cargo and functional modules; nebulae, asteroids, rifts and anomalies; NPC facial/species features, clothing and expressions; reusable animation templates. Define compatibility rules, attachment anchors, consistent visual conventions and stable component IDs. Configured objects retain recognizable appearance across encounters; visual changes may reflect world state and upgrades. Validate references and combinations. Measure actual asset size and rendering performance on target mobile devices; do not render all available objects simultaneously.

## Universe content pools
Separate appearance from identity and behavior. Data definitions for systems, planets/moons, stations, vessels, organizations, NPC occupations, encounters, discoveries and points of interest. Handcrafted permanent locations and important characters; configured persistent inhabitants and vessels; dynamic encounters selected by context. Preserve persistent identity and history when an encounter becomes recurring. Do not replace handcrafted stories or geography with indiscriminate procedural generation. Integrate through stable IDs and validated story references.

## Illustrative planning targets (not binding release requirements)
Initial component candidates: 8 star types, 16 planet surfaces, 12 planet palettes, 6 atmospheres, 8 cloud patterns, 6 ring configurations, 12 station cores, 20 station modules, 16 ship hulls, 10 engine configurations, 20 ship modules, 16 ship palettes, 12 nebula patterns, 16 asteroid shapes, 12 anomaly/rift effects, 12 NPC facial configurations, 16 clothing configurations, 16 skin palettes. Theoretical combination counts are not verified usable designs.
Possible eventual regional scale: 20–25 systems, 80–120 planets/moons, 30–50 stations, 40–60 ship designs, 100–150 persistent NPCs, 60–100 points of interest. A three-system initial slice is a candidate, not a commitment. Reconcile with existing lore and geography before choosing scope.

## Proposed organization and verification
Separate graphics, universe and stories content directories; exact layout/schema open. Adding a new configured object or story should ordinarily require only data definitions; new reusable components or capabilities may extend their respective libraries. Inspect Idle World, Sprite Factory, module-library and existing Farpoint Rift foundations before building. Verify representative combinations, stable appearance across reloads, story references, content additions to existing saves and mobile rendering performance. No code changes authorized by this brainstorming record.
