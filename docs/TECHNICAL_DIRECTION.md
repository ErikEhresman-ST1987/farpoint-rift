# Technical Direction
v1.0 | 2026-11-29
GAME_DESIGN.md governs creative direction. This document is research and planning, not implementation authorization.

## Architecture
Four independently expandable foundations: gameplay engine (authoritative actions/state), graphics library (presentation), universe library (persistent entities, encounters and contracts), story library (authored narrative). Ordinary content additions should not require engine changes. Stable IDs, versioned schemas, reference/dependency validation, migrations, compatible saves, idempotent rewards/effects, safe missing-content behavior and bounded event chains. No arbitrary executable story content. Exact directories and schemas open.

## Story integration
Inkjs plus structured registry favored for research, not selected runtime. Little Field Farm README, PROJECT-CONTINUITY.md and scene-rebuild/story-ink-registry.js were previously inspected: active Ink runtime, two three-chapter stories, objective registry, iPad playthrough/reload and preservation of farm progress. Older catalog-only runtime superseded. Offline story play and full backup/restore not specifically verified. Inspect active compiler, registry, host integration, tests and Story Engine Test Lab before implementation. Ink candidate handles branching narrative; registry conditions/objectives; engine validated gameplay and world effects. Human/AI brainstorm, approve narrative and objectives, author package, validate references/actions/branches, test and distribute. No dedicated editor or hot loading assumed. Compare alternatives only where necessary. Test delivery, branching rescue, recurring NPC occupation/location change and new content in existing saves.

## Graphics
Preferred research SVG/CSS reusable symbols, viewBoxes, attachment anchors, palettes and transforms/opacity. Limit DOM complexity, simultaneous animations and expensive filters; render visible objects only. Consider WebP or caching where advantageous. Test actual transfer/storage, memory, rendering, animation and touch on iPhone/iPad. No verified budgets. Short skippable/reduced-motion sequences; duration open. Inspect Idle World personnel/graphics, Sprite Factory research and module-library foundations before reinventing.

## Existing prototype — historical, not active build plan
Previous README described plain JS/Vite/PixiJS v8 and synthetic scene fixture following Workshop game-placement v1 (background, ordered sprites, absolute touch rectangles and hotspots; asset refs separate). Editable project JSON is not runtime placement data. Actual Scene Editor export, mobile touch, Vite build/Pages deployment were pending verification; no Ink, IndexedDB, service worker or save data implemented according to that README. Preserve code/assets/tests; do not assume prototype is production gameplay. Previous scene integration gate is superseded as the active plan; evaluate reuse of adapter, PixiJS and Workshop pipeline before deciding to retain or replace. No technical removal authorized.
Commands for existing prototype: npm install; npm run dev; npm test; npm run build. Not executed during documentation cleanup.

## Development approach
Human-directed, function-first, mobile-first, offline-first, local ownership, incremental approval and verification. Candidate sequence: inventory foundations and lore; prototype modular graphics and device performance; reconcile renderer/navigation; prototype one complete decision-driven adventure with persistence; test boarding, contextual encounters, recurring identities, contracts, costs and recoverable failure; verify new content in existing saves; expand to approved playable scope. This is not an approved increment schedule.

## Canon and historical records
The inspected main tree contains no standalone original lore/worldbuilding document; compatible original canon must be recovered and reviewed before naming systems/species or changing established narrative. Do not infer missing lore. Prior brainstorming and README are preserved in Git history at commit cec19efef86c58783eb25e83ffd2a345c8597ba8. Current design supersedes contradictory earlier planning. No code/assets changed by consolidation.
