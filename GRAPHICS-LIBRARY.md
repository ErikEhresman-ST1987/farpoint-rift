# Farpoint Rift — Shared Graphics Library

## Current visual direction — 2026-12-24
Goal Box v2.0 requires higher-quality stylized native SVG/CSS artwork, functional authenticity, coherent style, depth, meaningful variation, stateful interactive objects, selective animation and actual game-size quality. Quality first, modularity second, quantity third. Existing assets and acceptance records below are retained resources, not proof of meeting the new quality bar. Pause VG expansion queue; Foundation v2.0 approves environment-first integrated development, separate same-repo Graphics Lab hub (URL open), and evidenced reusable contributions to Module Library. Reuse existing galleries/development workspace where useful; isolate tests from campaign data. Focused research precedes representative proof. Consult current Module Library graphics/component protocols and Sprite Factory AI-START-HERE plus relevant contracts. No new workflow, engine or Workshop modification authorized; target-device verification required.

Read this before generating narrative locations, encounters, or gameplay presentation. Source of truth: current production-p01 branch. World Bible governs canon; graphical samples do not create canon. Existing development workspace: https://erikehresman-st1987.github.io/farpoint-rift/development.html

## Resource map
All source paths below are relative to src/production/. Read exported registries and sample configurations directly before choosing component IDs; do not invent identifiers.
| Resource | Module | Public API / configuration source | Status |
|---|---|---|---|
| Spacecraft | spacecraft-graphics.js | shipParts, shipSamples; renderShip(config, renderId, motion=false) | Existing production library |
| NPCs | characters.js, character-garments.js | species, wardrobe, accessories, expressions, samples, chooseAppearance; renderCharacter(appearance, renderId, portrait=false) | Existing production library |
| Stations/buildings | facility-graphics.js | structureParts, structureSamples; renderStructure(kind, config, renderId); renderDevelopment(record, renderId) | Existing production library |
| Interiors/bridge | scene-graphics.js, content/scene-access.js | sceneMarkup(sceneState, renderId), sceneChoices, roomNames | Existing production library |
| Docking berth | docking-graphics.js | renderDockingBerth(profile, renderId) | Commercial, engineering, mining; P02c-3 visual acceptance pending |
| Destination exterior | destination-graphics.js | destinationExterior(destinationId, berth, renderId) | Production G01/G02 approach and modular facility integration; P02c-3 docking environment |
| Planets | planet-graphics.js | merath, planetSamples; renderPlanet(config, renderId, {x,y,r}) returns SVG group | G01a 9/9; G01b visual approval and G01b-1 5/5; development only |
| Space environments | space-environment.js | environmentParts, environmentSamples, renderEnvironment(config, renderId), renderAsteroid(shape, renderId, placement) | G02a/G02a-1 visually accepted; development only |

## Narrative to gameplay handoff
Narrative authors describe the scene and reference a library, existing sample/configuration ID or explicit valid component configuration. Do not embed SVG in Ink or story content. Example handoff (illustrative metadata, not an implemented schema):
- location: established Merath destination (use actual destination ID from content)
- exterior: planet-graphics.js / merath (config id avelis:merath)
- environment: space-environment.js / environment-2 (standard starfield; provisional until G02a acceptance)
- interior: scene-graphics.js / room bridge, berth free
- characters: existing campaign NPC appearance records, not gallery sample identities.
Gameplay resolves references against registries, validates configuration, assigns unique render IDs, and renders in existing scene layers. Preserve stable identity across visits and saves; no random regeneration on render. Gameplay owns physical access, travel, interactions and authoritative instrument data. If a needed graphic is missing, request it from graphics workstream; do not invent an implemented asset or silently replace approved art. New sample IDs are not destination IDs. No new save schema or narrative parser is authorized by this document.

## Planet configurations
merath = avelis:merath; additional samples: sample:terrestrial, sample:desert, sample:rocky, sample:volcanic, sample:frozen, sample:gas, sample:rocky-moon, sample:icy-moon. These eight are visual examples, not named canon worlds. Gas sample has rings. Merath unchanged from G01a.

## Environment configurations
- environment-1: Sparse starfield
- environment-2: Standard starfield
- environment-3: Dense starfield
- environment-4: Individual asteroid
- environment-5: Sparse asteroid field
- environment-6: Dense asteroid field
- environment-7: Violet nebula
- environment-8: Teal nebula
- environment-9: Amber nebula
- environment-10: Blue star
- environment-11: Gold star
- environment-12: Red star
- environment-13: Orbital environment
Render environment in a 1000 × 370 SVG coordinate space. Asteroid shapes: angular, elongated, rounded. Components can be combined via explicit config keys in environmentParts. Fixed deterministic star/field layout; no campaign state.

## Maintenance and acceptance
Graphics workstream updates this catalog and continuity whenever a module or acceptance status changes. Narrative and gameplay chats read latest branch, World Bible, Foundation, Continuity and this catalog at each relevant increment. Use existing development workspace for visual verification; CI is not visual approval. Selective production integration requires human approval. Preserve existing modules and save compatibility. Construction protocol: [modular SVG](https://github.com/ErikEhresman-ST1987/module-library/blob/main/graphics/modular-svg.md) and [native scenes](https://github.com/ErikEhresman-ST1987/module-library/blob/main/graphics/native-interactive-scenes.md). No Sprite Factory changes.


G02a-1: starfield counts sparse 110, standard 220, dense 440. All other artwork retained. User positive visual feedback on G02a; revised density visually accepted; remaining individual functional checks not separately reported.

G02a-1 user visually accepted revised artwork. Available for narrative planning and selective gameplay integration subject to approval.


## G03a station interiors (development only, user verified)
Module: src/production/station-interiors.js. Exports interiorParts, interiorSamples, renderInterior(config, renderId) (complete SVG, 1200 × 720), interiorContact(appearance, renderId) (existing character renderer, separate layer). Explicit configuration keys: room = terminal/administration/commercial/engineering; profile = human/velari/draketh/sethari/tavren/mixed; palette = heritage/cool/warm; furnishings = standard/compact. 24 curated base configurations; palette and furnishing variants optional. Semantic data-interior-target anchors identify visible objects, not implemented actions. Narrative may reference room/profile but must not infer access or demographics from architecture. Gameplay integration separately approved. Gallery currently previews rooms without NPCs; existing character renderer available for later composition.


G03a: user reported all 16 verification checks passed, including all room types and profiles, selectors, deterministic rebuild, performance and previous galleries. Representative visual acceptance; not exhaustive inspection of 144 combinations. NPC placement and gameplay integration remain deferred. G04 proposed next, pending approval.


## G04a planetary surfaces (development only; user verified)
Module src/production/planetary-surfaces.js: surfaceParts, surfaceSamples, renderSurface(config,renderId), full SVG 1200 × 720. Explicit keys biome: temperate/oceanic/desert/barren/frozen/volcanic; site: wild/outpost/settlement/industrial; profile: human/velari/draketh/sethari/tavren/mixed; light: day/dusk. Existing facility renderer reused; profile maps to existing facility geometry and palette, mixed uses multiple profiles across buildings. Wild sites ignore profile visually. Facility target markers are presentation only. No location assignment or gameplay effects. 288 selectable combinations, not all visually distinct or verified.


G04a: user reported all 16 device verification checks passed, no visual changes requested. Representative visual acceptance, not exhaustive inspection of 288 selectable configurations. Production integration remains deferred. G05 proposed next, pending approval.


## G05a spacecraft interiors (development only; user verified)
Module src/production/ship-interiors.js: shipInteriorParts, shipInteriorSamples, renderShipInterior(config,renderId), full SVG 1200 × 720. room: cargo/engineering/quarters/common/medical/airlock; profile: human/velari/draketh/sethari/tavren/mixed; condition: maintained/worn/damaged; lighting: normal/emergency. 216 selectable combinations. Reuses G03a terminal shell by removing its furniture at information marker; explicit guard against changed shell contract. Condition and lighting are static presentation only, not authoritative damage or pressure. data-ship-interior-target marks objects for future integration. Existing bridge unchanged.


G05a: user reported all 16 device verification checks passed, no visual changes requested. Representative visual acceptance, not exhaustive inspection of 216 configurations. Static condition/lighting and station shell dependency retained; production integration deferred. G06 proposed next, pending approval.


## G06a visual sequences (development only; user verified)
Module src/production/visual-sequences.js exports sequenceParts, sequenceDuration(sequence), renderSequence(config,renderId,{motionEnabled,finished}). IDs: departure, arrival, docking, undocking, landing, launch, rift-transit, rendezvous, boarding, evasive, asteroid-navigation, disabled-vessel, rescue, exhaust, sparks, emergency-lights, smoke, scan, moving-stars, atmosphere. Optional config keys ship, otherShip, station, environment, surface, interior use existing renderer configurations. Full SVG 1000 × 370. Native SVG declarative animation (SMIL), not CSS keyframes; no JS frame loop. Finite sequences 3500ms or 4500ms; effects loop until stopped. Host owns playback lifecycle, reduced-motion preference, cancellation and authoritative gameplay outcomes. Static finished preview is illustrative, not a simulation. Gallery supports play/replay/skip, stops on selection or page hidden. No gameplay bindings.


## Graphics expansion closure — G01–G06
G06a: user reported 20/20 device checks passed, no visual changes requested. All six planned graphics increments visually accepted in development workspace. Representative acceptance only, not exhaustive combinations or production integration. Narrative and gameplay development should consult GRAPHICS-LIBRARY.md and actual renderer contracts, reference stable configurations rather than generated markup, preserve World Bible canon, and separately authorize and verify production integration. G06 animations are illustrative; host owns cancellation, reduced motion and authoritative outcomes. No further graphics expansion authorized by this closure.

P02d-4a: selective G03 station production integration via facility-artwork.js; existing room access and service handlers retained. Mining room and planetary scenes retain prior renderer. Device acceptance pending.

P02d-4a verification: implementation c2a86ba2245514b0826b3d1313bb933caba58e02; workflow 47266622947 verify/deploy successful, 164/164 automated tests, zero vulnerabilities. Human reported 15/15 iPad checks passed, including all upgraded station rooms, mining access, services, doors, boarding, menu, save preservation, clipping and performance. No corrections requested. Formal acceptance pending. P02d-4b planetary surface integration proposed, not yet authorized.

P02d-4b: planetary-landing-artwork.js composes G04 landscape with explicit existing facility samples and semantic access; shared landed bridge and outdoor scene. No new site types or canon destinations. Verification pending.

P02d-4b verification: commit dd7c7688f080123c53107cf1735a976e033f4e54, workflow 47267254676 successful verification and deployment, 165/165 automated tests, zero vulnerabilities. Human reported 15/15 iPad checks passed, including Merath and Talora landed views, outdoor graphics, all room access, boarding, save preservation, clipping and performance. No corrections requested. Formal acceptance pending; P02d-4c selective travel animation integration proposed, not authorized.

P02d-4c: G06 operation and moving-stars sequences integrated via travel-presentation.js, destination approach uses existing production exterior. No encounter/effect integration beyond moving stars. Device verification pending.

P02d-4c verification: implementation 0a4a2e39e1d35c7824f8be40ca8240d57c455e84, workflow 47268647775 verify/deploy successful, 166/166 automated tests, zero vulnerabilities. Human reported 15/15 iPad checks passed, all operation sequences, moving stars, approach, automatic arrival, skip, costs, access, visual quality and performance. Reduced-motion device verification not separately reported; generic ship model retained. No corrections requested. Formal acceptance pending; P02e integrated foundation verification proposed, not authorized.

## P03c-2e narrative presentation
Native narrative-graphics.js resolves trusted manifest artwork by stage/outcome or entry; supports facility, bridge, surface, ship-interior, finite sequence, comet, survey-module, storm and optional existing character portrait. Uses static fallback and optional replay/skip with reduced motion. New geometry is provisional pending actual story integration and device visual acceptance. No Workshop changes or new dependency. CI pending.

## Approved adventure character presentation (P03c-4b)
Physical conversations use full figures anchored to the scene floor with proportional scaling and grounding shadow. Remote conversations use a portrait in the dialogue panel, not a floating head in the environment. Facility, ship-interior, surface and storm default physical; space/sequence default remote when a character is specified; explicit presentation override supported. Same identity and renderer in both modes. No Workshop changes. Actual device composition and perspective require verification.

P03c-4c: physical narrative figures use species-specific foot anchors derived from existing paths; indoor height 49% of scene, outdoor 30%, foreground ground contact and tighter shadow. Provisional visual values pending device confirmation. Remote portraits unchanged.

## VG01 — Merath environmental enhancement
User approved first visual increment. Shared temperate renderer adds layered ridge and meadow geometry, bounded static seeded noise, canopy gradients, foreground tree shadows; narrative storm cloud gradient. Other biomes, building placement, interaction and character anchors retained. Module Library native-svg-css v1.1 environmental recipe applied; no dependencies or Workshop changes. Visual and target-device performance acceptance pending; no claim of measured improvement. Next VG02 subject to VG01 acceptance.

VG01 accepted: implementation 3cd602fe930ab5c80e29e25ee96ed3626adac5eb; workflow 47589053237 verify/deploy successful, 263/263 tests, zero vulnerabilities. User reported all nine device checks passed, including visual improvement, character grounding, controls, save preservation and smooth transitions. Qualitative performance acceptance only; no measured frame/GPU/battery benchmark. Temperate enhancement accepted; other biomes unchanged. Next proposed VG01b extend material-specific landscape treatment to remaining biomes before VG02.

VG01b: approved remaining five biome material treatments. Static seeded clipped terrain texture, barren crater shading, desert dune contours, frozen fissures, volcanic rock detail, ocean reflection paths. Temperate branch unchanged. Ocean motion deferred until host lifecycle/reduced-motion integration can be verified; no unowned animation. Five additional tests. CI and device acceptance pending.

VG01b accepted: commit 53326e039f42788f524a965e0b1b41012b2349a3, workflow 47590017529, 268/268 automated tests, zero vulnerabilities, verify/deploy successful. User reported all nine device checks passed including all six biomes, Talora controls and smooth performance. Ocean animation deferred by approval; performance qualitative, not instrumented. VG01 planetary graphics complete. Next VG02 space environments and celestial bodies.

VG02 approved: shared planet renderer static clipped seeded grain, gas band and storm accents; space renderer warmer star colors, layered diffuse nebula gradients, stellar grain and rim, asteroid facets. Existing orbital composition inherits improved planet; no geometry/placement changes to ships/stations. No new dependencies or animation. Two additional tests; CI/device acceptance pending. Atmospheric scattering and orbital lighting are approximated by existing gradients rather than a physical lighting model. Module Library native SVG/CSS environmental recipe and component catalog consulted.

VG02 accepted: commit 502e8e86fd0b8084b8d34ab285f71dbdb6ed0686; workflow 47597453257; 270/270 automated tests, zero vulnerabilities, verify/deploy successful. User reported all eleven device checks passed, including celestial detail, orbital placement, navigation, smooth perceived performance and worthwhile visual improvement. Performance qualitative, not instrumented; simplified lighting retained. Next VG03 station and ship interiors.

VG03 approved: shared station/ship shell adds recessed panels, species-sensitive trim, ceiling supports, floor illumination and bounded static grain before door/furniture targets. Ship rooms add small local equipment and living details. No new rooms, target geometry, character positions or gameplay changes. Existing laboratory fallback and bridge renderer unchanged; dedicated laboratory/bridge enhancement not included in this commit. Two new tests; CI and device acceptance pending. Native interactive scenes and environmental recipe guide adaptation.

VG03 accepted: correction d30524e6f30cbd98ff270e3da5554b17ffff12b1, workflow 47608893696, 272/272 tests, zero vulnerabilities, successful deployment. User explicitly reported pass on everything (12/12 device checks). Initial missing test import corrected; no renderer changes in correction. Perceived performance qualitative. VG03b dedicated bridge/laboratory and station furnishing refinement remains pending approval.

VG03b approved: static pointer-transparent bridge trim and console accents, lab diagnostic equipment, commercial merchandise and engineering conduit details. Preserve original window, gauge bindings, interaction targets, room layouts and character placement. No new dependencies or workflow. CI and device acceptance pending.

VG03b accepted: implementation 97acd22a4bdb111ef53d18d6ec2ba76222d558fa, workflow 47609881363, 273/273 tests, zero vulnerabilities, successful deployment. User visual acceptance: 'Looks good'. Individual device checklist results were not separately reported. VG03 interior workstream closed on overall acceptance; VG04 exterior structures and spacecraft next, pending design approval.

VG04a implementation: shared facility front/side gradients, roof/base edge highlights, recessed windows, station ring trim, pod seams, core and docking highlights. Stable configurations, palettes, dimensions and motion retained. No new filters/dependencies. Species-specific new geometry not introduced; existing palette/config distinctions preserved. CI and visual verification pending.

VG04a accepted: commit 7e3b54fa66d98372f118d95823532dfaf8820f04, workflow 47610578193, 274/274 tests, zero vulnerabilities, deployment successful. User overall visual acceptance 'Looks good'; individual checklist results not separately reported. VG04b spacecraft next.

VG04b implementation: component-specific hull seams, cockpit reflections, engine housing trim and utility module edge highlights; refined metal/finish gradients. Existing exhaust geometry, animation, configurations and state unchanged. No filters or dependencies. Automated and visual verification pending.

VG04b accepted: commit a36eb70733cdb0176827a3a73d9f154f0b78d668, workflow 47611157649, 275/275 tests, zero vulnerabilities, deployment successful. User overall visual acceptance: 'Everything looks great'. Individual device checks not separately reported. VG04c integrated exterior verification next.

VG04c: added integrated exterior regression tests for actual station approaches, landing building controls, travel operation SVG paint references and serialized spacecraft configurations. Existing P02e campaign circuit remains part of full suite. No runtime or release label change; VG04b remains deployed visual baseline. CI pending.

VG04c accepted and VG04 closed: regression commit ed23b7bf1682e7d871e233c36484bdc31bf3a554, workflow 47611494237, 279/279 tests, zero vulnerabilities, successful deployment. No new runtime changes or repeat device verification; prior VG04a/b visual acceptance retained. VG05 detailed design next.

Approved revised graphics roadmap (2026-12-09): VG05a human detail/readability, VG05b alien detail/readability, VG05c material-informed clothing/equipment, VG05d verification; VG06a atmospheric lighting, VG06b narrative effects, VG06c selective articulated interactions, VG06d verification; VG07 final regression; P04 gameplay resumes, P08 modular environment expansion. Adopt Module Library R01–R06, NG-A and Gold & Fortune readability/footprint lessons selectively; no pixel-art migration or unaccepted P2 research. Preserve accepted VG01–04 assets unless specific deficiency. VG05a implements human face and hair highlights, eye catchlights; background readability requires device review. No identity, anchor, wardrobe or save changes. CI pending.
