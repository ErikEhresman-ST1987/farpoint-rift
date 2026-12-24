# Production content organization — P01a-2

## Status clarification — 2026-12-24
The P01a-2 empty-content statement below describes the original scaffold, not current production. Consult current definitions and PROJECT-CONTINUITY.md for actual content and evidence. Goal Box v2.0 governs future design; no schema or content changes authorized here.

No canonical content yet. Directory and shared definitions intentionally empty.
- directory.json: schema 1, systems [{id,version,links}]. Links reciprocal, unique; system IDs lowercase slugs; shared is reserved.
- shared/definitions.json: schema 1, definitions array. Shared reusable species, ship/equipment, character appearance, facility, environment, commodity definitions as needed.
- regions/<system-id>/v<version>.json: schema 1, id, version, definitions array. Add files when geography is approved; version-specific paths are a provisional convention.
- Each definition: {id:"namespace:slug",kind,version,refs:[{id,kind}],data:{...}}. IDs unique across kinds within namespace; never recycle. Shared namespace is shared; region namespace is system ID. References resolve within shared and current region only for now; cross-region references need explicit later contracts. Definition version is separate from package and save schema. Payload data is not yet domain-validated; no arbitrary executable data.
- Persistent individual IDs/configurations belong to campaign state; authored unique people may have definitions, but mutable careers, locations and relationships belong to campaign. Graphics render from stable configuration; no saved SVG markup.
- Narrative source/compiled Ink organization will follow the accepted independent package guide when implemented; this envelope does not replace Ink validation.
- Additive content must preserve referenced IDs and compatible meaning. No migration, fetch/cache loader, production campaign or domain payload validation is implemented here.
