# Story Content Architecture — Brainstorming v0.1
2026-11-29. Companion to EVOLVING_DESIGN_DIRECTION.md.

## Agreed requirement
Stories must not be hardwired into game code. Adding new stories must be easy, including additions to an existing playthrough. Separate authored content from reusable engine functionality. Preserve handcrafted storytelling, persistent characters and the evolving universe.

## Proposed architecture
Independent declarative story packages, discovered via a content registry (which may be generated at build time), interpreted by a common story engine. Packages reference shared universe entities or introduce new ones. Support dialogue, triggers, conditions, objectives, decisions, encounters, rewards, consequences and connections to other stories. Engine exposes reusable validated actions such as talk, travel, scan, acquire, deliver, repair, rescue and trade. No arbitrary executable code in story packages. New gameplay capabilities may require engine extensions, which should be reusable rather than story-specific.

Candidate package structure: stories/<stable-story-id>/story.json, dialogue.json, characters.json; optional location and graphics definitions. This is illustrative, not an approved schema. Reuse existing entity IDs and modular graphics configurations. Support independent missions, episodes, character arcs and major interconnected arcs.

## Authoring workflow
Human and AI brainstorm adventure conversationally; agree on narrative and gameplay; AI produces package using documented capabilities; validator checks schema, references, dependencies, supported actions and branch integrity; test in game; register and distribute content without changing core engine for ordinary stories. No dedicated human-facing story editor required. Document AI-facing content contracts and examples. Do not assume hot loading or automatic network updates; distribution mechanism remains open.

## Persistence and integrity
Stable IDs, versioned schemas, dependency checks, persistent objectives and decisions, compatible saves across content additions, explicit world-state effects and conflict handling. Validate missing references, duplicate IDs, unsupported actions, unreachable or broken branches where detectable. Define migrations for changed content, safe behavior for absent packages, and idempotent rewards/effects to prevent duplicate application. Test adding stories to an existing save. Avoid arbitrary code execution and unbounded event chains.

## Research before commitment
Compare structured JSON, Ink, Yarn Spinner and hybrid formats for branching dialogue, mission conditions, world-state changes, mobile/offline integration and AI authoring simplicity. JSON is an initial candidate, not a selected implementation. Existing README says Ink is not implemented. Review earlier Farpoint Rift technical plans before choosing.
Prototype at least a simple delivery, branching rescue and recurring NPC arc that changes occupation/location; add a follow-on story to an existing save without engine changes. Verify content validation, persistence, dependency behavior and device usability. Exact schema, runtime, registry, packaging and update workflow remain open. No code implementation authorized by this record.
