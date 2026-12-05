# P03c-2 — Shared capability assessment
2026-12-04. Human approved all nine remaining Batch 02 narratives as written. P03c-1 accepted. Technical proposal pending approval.
Inspected production campaign/adventures.js, continuation.js, travel.js, new-game.js, content/narrative.js and GRAPHICS-LIBRARY.md. Existing runtime has single location/room eligibility, no gameplay effects, explicit two-package loading, optional saved adventures and derived journal. Travel uses five local facilities, atomic depart/engage/arrive/berth; pending journey only permits arrival. Cargo is string array; credits integer; contacts map. Do not assume a general contract, passenger, discovery or interrupted journey engine.
## Shared implementation proposal
1. Generated validated story directory; preserve existing opening and FR-S002 version and saves. Additive registration, stable IDs reconciled with root STORY-REGISTER.md.
2. Stage-specific eligibility and journal guidance; Ink stage metadata and host validation. Keep authored temporary scenes separate from permanent facility positions.
3. Explicit allowlisted atomic effects for payments, cargo reservation/delivery, passenger assignment/delivery, contacts and discovery records. No arbitrary executable story effects. Exact payment/cargo values require economic approval; no invented amounts. Preserve actual outcomes and prevent duplicate effects.
4. Bounded optional travel encounters: persist pending journey and encounter, suspend auto arrival while unresolved, resume paid journey without duplicate charges. No real-time simulation.
5. Orenna requires explicit access design; do not silently relocate salvage. Use existing local destination or approved encounter route only after review.
6. Native scene composition and existing G01–G06 resources; review Sprite Factory entry and relevant contracts before implementation. Comet, survey module and storm atmosphere are outstanding visual resources, not proven assets. No Workshop modifications.
## Grouping
A: Trial Run, Apprentice, Window of Opportunity: authored excursions, payments, optional passenger transport, observation.
B: Last Contract, Empty Bridge, Beyond Ridgeline: actual freight/passenger delivery, distress encounter, survey payment/discovery.
C: Unwelcome Company, Something Worth Saving, Before Storm: encounter withdrawal/negotiation, salvage and scientific records, environmental outcomes. NPC cargo loss is not player cargo loss.
Groups internal, not mandatory player sequence. No per-story approvals within approved technical scope. No tactical combat, equipment simulation, skill engine, weather simulation or broad economy. Exact effects, IDs, amounts and Orenna route still unresolved. No gameplay code changed.
