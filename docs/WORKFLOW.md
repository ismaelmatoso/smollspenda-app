# Working on SmollSpenda efficiently

Priorities, in this order: **quality, then effort (reading less), then time**. Waiting longer for a test is fine; re-reading the code base to find out where things stand is not.

## Who the app is for

Many requests come from one family's real life, but SmollSpenda is for every household, in every language and country it supports, and at every level of detail and comfort with technology:
- **Levels:** someone who only logs money in and out (and maybe piggy banks) must never have to say how they paid, where their cash is or what a statement column means. Detailed tools (cash places, payment methods, taxes, tithe, statements) stay optional: off, hidden or reduced to one button until the person uses them, and they store nothing until then.
- **Cultures:** no names of one country's banks, shops, taxes or regulators in other languages' texts; the currency comes from the household (`CUR`, `CEM`), never a fixed €; dates, numbers, statement formats and wording cover the app's 9 languages and 20 regions. Country-specific tools default by region (e.g. `irsOn()`).
- When a change looks tied to one family or country, generalise it, or gate it by region or by use, before shipping.

## Where things stand (one screen)

```
node tools/roadmap.cjs --brief
```

Version, what is open for the owner and for development, and every `TODO(area)` / `FIXME(area)` tag in the code. Start every session here instead of reading code.

- `docs/roadmap.json` is the single source for the owner checklist (`docs/PUBLIC_BETA_CHECKLIST*.md`) and the development backlog (`docs/TODO*.md`). Edit the JSON and run `node tools/roadmap.cjs`; `npm test` fails if the generated files are out of date.
- Anything that needs the owner (accounts, keys, stores, decisions) is an item with `who: owner` — never buried in a report. An item with `kind: ok` is an authorisation: when it is ticked, development acts.
- Leaving something unfinished in the code: a one-line `TODO(area): what` (or `FIXME(area): what` when it is wrong today). The index picks it up.

## Finding code without reading it

- `grep -n "function name\|name=" src/base.html src/modules/*.js` and then read only those lines (`sed -n 'A,Bp'`).
- Hook registries in `src/base.html` (`ALH`, `RH`, `SYU`, `SYH`…) are the extension points; `tests/t_overrides.cjs` fails if a module reassigns or re-declares a function.
- Data that syncs: `tests/sync_keys.json` (every key has a class). Restore sections: `src/modules/section-backup.js` (`SBD`).

## Changing things

| Task | Tool |
|---|---|
| Texts in 9 languages | one JSON file → `python3 tools/i18n_add.py file.json` (plural `.few`/`.many` only for uk and ru) |
| Build | `python3 tools/build.py` (once per batch; never while UI tests run) |
| Help and tutorial | add the FAQ entry with the feature; `node tools/gen_tutorial.js` |
| Names of screens and buttons (SmollSpeak) | after a build that adds or moves them: `node tools/speak.cjs --since v0.NN` ([SMOLLSPEAK.md](SMOLLSPEAK.md)) |
| Screenshots | `node tools/shots.cjs` (`LANGX=<lang>` for one language) |
| Upgrade from an old install | `node tools/upgrade_check.cjs <old www/index.html>` |

Definition of done for a feature: works in the 9 languages (title case for labels), FAQ/tutorial updated, a test that would fail without it, docs that mention it updated, no new silent `catch`.

## Testing

1. The test of what changed (seconds).
2. `npm test` (native and code checks, about a minute).
3. `npm run test:ui` once at the end of a batch (about 5 minutes); coverage (`node tools/coverage_all.cjs`) before a release.
4. Security-sensitive changes (keys, members, sync): a second, independent review with proof-of-concept scripts before shipping.

## Big batches: checkpoints

A request with many parts is split into blocks so that running out of tokens never loses work.

1. Work on a branch `wip/<name>` (workflows only react to `main` and tags, so nothing is built or released from it).
2. Keep `docs/WIP.md` on that branch: objective, blocks done, blocks pending, next step, how to resume (template below).
3. After each block: tests green, commit, push the branch, tick the block in `docs/WIP.md`. No version bump, no APK.
4. A new session starts by reading `docs/WIP.md` (`git fetch && git checkout wip/<name>`) and continues at the next step.
5. At the end: merge into `main`, delete `docs/WIP.md` and the branch, raise `VERSION` once, run the full tests, push once. One request, one version.

```
# WIP: <name>
Objective: <what the owner asked for, in one line>
- [x] 1. <block> (commit abc123)
- [ ] 2. <block>
Next step: <exactly what to do first>
Resume: git fetch && git checkout wip/<name>; node tools/roadmap.cjs --brief
```

`docs/WIP.md` never exists on `main`.

## Shipping

1. Raise `VERSION` (every push; minor for features, patch for fixes), build, commit.
2. Push, then **check the build**: `gh run list -R ismaelmatoso/smollspenda -L 3`. A push is not finished until the APK workflow is green and the release exists. (v0.48–v0.50 shipped no APK because nobody looked.)
3. Never push the rewritten history over `main` by accident: work in a fresh clone of `main`.
