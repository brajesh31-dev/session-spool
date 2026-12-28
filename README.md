# Session Spool

![Original mechanical scheduling desk illustration](site/spool.svg)

**A tiny constraint machine for a fictional workshop.** Session Spool solves small, finite placement puzzles in the browser. Imagine a handful of activities requiring particular room capabilities, abstract time blocks and mutually exclusive tracks. Pin a feasible placement, switch off a room or compare objectives; the schedule and constraint receipt recompute immediately.

The model is intentionally fictional. It is not a booking calendar, venue availability tool, participant allocation tool, capacity calculator, safety plan or operational event recommendation.

## Run locally

The browser runtime has no dependencies or external API. Serve the local site directory using HTTP; Node 20+ is needed for testing only.

```sh
npm test
python3 -m http.server 8080 --directory site
```

Visit http://localhost:8080/. Direct file opening will not work because the scenario catalogue is requested over a local HTTP origin. Browser test prerequisites are described in [testing](docs/TESTING.md).

## Try a workshop

1. Choose Studio sprint, Library lab or Crossing signals.
2. Read the exact schedule: a room can hold one session per block, a track cannot overlap itself and fixed pauses are never used.
3. Switch off a room and observe the schedule. The solver visits every feasible assignment leaf under the declared constraints.
4. Select a session and a candidate placement, then Lock placement. Compatible changes pin the session. Incompatible changes are rejected and the previous situation remains.
5. Unlock selected or undo the last successful room/lock edit. Reset clears room restrictions and locks while retaining the chosen comparison objective. A scenario change starts fresh under Most sessions.
6. Inspect the not-placed list and per-session receipt. When a session has no compatible room and block the explanation explicitly says so. Otherwise its absence is a property of the selected optimum, not necessarily proof it could never appear.

The summary includes placed session count, arbitrary priority tokens and the number of feasible recursion leaves inspected. These are not ratings of people or measurements of efficiency in any real organization.

### Compare objectives

Most sessions maximizes the number placed first, then priority points. Most priority points reverses those two terms. A deterministic lexical tie-break resolves equal scores. In Crossing signals choose Most sessions to see two low-point activities placed for a total of two points. Switch to Most priority points: one different activity wins with four points. The visible trade-off is intentionally designed into the fictional scenario.

## Architecture and scope

```text
fictional catalog -> validation -> room/block candidates
                                    |
                              fixed locks + track rules
                                    |
                         exhaustive finite enumeration
                             /             \
                         objective       constraint receipt
```

The exact model is a pure module separate from the DOM. Its exhaustive search is bounded to tiny scenarios and does not claim general real-world scheduling performance. See [algorithm and examples](docs/MODEL.md).

Independent concept inspired by the public [New York City Hackathon Guide — Design / Run-of-Show](https://www.nyc.gov/html/hackathon/html/design.html), which discusses planning the order and duration of activities, breaks, speakers and demonstrations. It is a problem-context reference, not a particular competition call or event entry. No official schedules, participant code, materials, photographs, logos, real people, venues or external data are copied. The [provenance guide](docs/PROVENANCE.md) explains what is invented.

## Project documentation

- [Model, exact objectives and oracle](docs/MODEL.md)
- [Data provenance and limits](docs/PROVENANCE.md)
- [Accessibility and manual QA](docs/ACCESSIBILITY.md)
- [Testing and Pages operations](docs/TESTING.md)
- [Security and privacy](SECURITY.md)
- [Contribution](CONTRIBUTING.md)
- [Support](SUPPORT.md)
- [Rights notice](NOTICE.md)

There is no account, data collection, storage, booking or external submission. All state is temporary. This is a source preview, not a licensing or registry action.

## Verified source preview

[Live interactive application](https://brajesh31-dev.github.io/session-spool/) · [Pages and hosted browser verification](https://github.com/brajesh31-dev/session-spool/actions/runs/52265296610) · [CodeQL](https://github.com/brajesh31-dev/session-spool/actions/runs/52265296534). Both hosted checks passed at source commit `3c1eb89b6178dc52ae6657d124df8998094a8fe8`. Ten exact public resources matched, including the home URL and custom 404; an unknown route returned actual HTTP 404. Independent live interaction confirmed the Crossing signals transition (two sessions/two points → one session/four points), lock, refused disable of the locked room and undo. All four security alert lists were empty.
