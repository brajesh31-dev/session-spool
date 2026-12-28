# Exact finite allocation

## Data and eligibility

A scenario consists of one to three fictional rooms, one to four abstract blocks and one to seven sessions. Every room has a list of named capability tokens. Blocks are either reserved pauses or normal blocks. A session specifies a track token, required capabilities, permissible normal blocks and an integer priority from one to four. IDs must be unique within the record kind. The validator rejects unsupported sizes, duplicates, bad priority, malformed capabilities and session allowed lists referring to reserved or nonexistent blocks.

A candidate placement consists of a session, room and block. It is individually eligible if the room is present, the block is not a pause, the session's allowed-block list contains it, and the room provides every required feature. To be jointly feasible, no two assigned sessions share a room and block, and no two sessions in the same track share a block. Tracks are fictional abstract activity families, not teams or people. Rooms have no numeric capacity or safety meaning. There is one abstract unit of occupancy per room and block.

Locks are explicit required placements. The model first verifies every lock against individual eligibility and all other locks. A room switch that would invalidate a lock is rejected entirely. Another session cannot be locked at the same room/block or same track/block. Moving an existing session's lock replaces it if the new combined constraints remain valid. A rejected change never updates the state or the prior undo snapshot.

## Enumerate and rank

Sort session IDs lexicographically. Start with verified locked placements. For each unlocked session, recursively consider each eligible nonconflicting placement and the unplaced alternative. At every complete leaf, compute count and sum of priority tokens. Compare lexicographically by the chosen primary objective, the secondary objective, then deterministic smallest signature. The signature represents every sorted session ID's room/block string or a tilde if unplaced. The tie-break chooses a stable output even if input record order changes, without pretending one equal schedule is inherently better.

The procedure is exhaustive: every feasible schedule includes exactly one choice per session, and the recursion considers every such choice unless it already conflicts with a previous fixed or selected placement. The unplaced branch always exists. An extension cannot repair a room or track collision, so excluding conflicting partial schedules is safe. Every complete feasible leaf is scored. There is no heuristic claiming global optimality beyond this finite model, no model training and no stochastic inference.

The worst-case branching depends on the eligible room x block count; even a few more sessions can grow the search sharply. The catalogue is limited to three tiny cases. It is unsuitable for handling real timetables, dynamic durations or venue logistics. Feasible leaves is the actual count of recursion leaves scored, not a benchmark or a runtime estimate. A session with individually eligible placements may still be absent from the chosen optimum due to joint constraints and ranking; the UI deliberately distinguishes that from no individual candidate.

## Worked examples

Studio sprint has three rooms and two working blocks separated by a reserved pause. A screen exists only in the Lamp room, and the Quiet nook supports the quiet requirement. Initially the maximum count is five of six and the priority score is fourteen. Turning Lamp off removes both screen-dependent sessions from the candidate space; the optimum places four sessions with eight points. Lock Paper prototypes into Ink table in Block A. A subsequent attempt to lock Concept brief into Lamp room in Block A violates track exclusivity, even though the rooms differ. Attempting to disable Ink also violates the active lock. Both changes fail without mutating state. Undo can restore the immediately previous valid edit.

Library lab includes three normal blocks and one pause, two rooms and six sessions. Its optimum is five placements and sixteen points. Without the Folio table only two screen activities remain possible, with seven points. This is a fictional capability restriction rather than an accessibility judgment about any actual library.

Crossing signals contains one normal block, two rooms and three sessions. Feature demo supplies four tokens and requires the Projector table, while Card sketch has one token and shares Feature demo's track. Slide outline has one token and requires the same Projector table as Feature demo. Selecting Feature demo excludes both other activities; excluding it permits both. Maximizing count yields two sessions/two points; maximizing points yields one session/four points. This is an explicit objective trade-off, not a hidden weighting.

## Independent verification

The test oracle forms the full Cartesian product of every normal room-block pair plus unplaced for every session. Unlike the production solver, it does not prune partial schedules or call the candidate function. At each complete candidate it independently rejects incompatible room features, disabled rooms, block restrictions, duplicate occupied cells, duplicate track/block and missing locks. It then computes both scores and signature. All 32 room mask/objective combinations across the three puzzles agree, as does a lock-constrained comparison. Additional tests cover the explicit trade-off, known scores, lock rejection, single undo and order independence.
