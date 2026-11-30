# Working on SmollSpenda efficiently

Priorities, in this order: **quality, then effort (reading less), then time**. Waiting longer for a test is fine; re-reading the code base to find out where things stand is not.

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
| Screenshots | `node tools/shots.cjs` (`LANGX=<lang>` for one language) |
| Upgrade from an old install | `node tools/upgrade_check.cjs <old www/index.html>` |

Definition of done for a feature: works in the 9 languages (title case for labels), FAQ/tutorial updated, a test that would fail without it, docs that mention it updated, no new silent `catch`.

## Testing

1. The test of what changed (seconds).
2. `npm test` (native and code checks, about a minute).
3. `npm run test:ui` once at the end of a batch (about 5 minutes); coverage (`node tools/coverage_all.cjs`) before a release.
4. Security-sensitive changes (keys, members, sync): a second, independent review with proof-of-concept scripts before shipping.

## Shipping

1. Raise `VERSION` (every push; minor for features, patch for fixes), build, commit.
2. Push, then **check the build**: `gh run list -R ismaelmatoso/smollspenda -L 3`. A push is not finished until the APK workflow is green and the release exists. (v0.48–v0.50 shipped no APK because nobody looked.)
3. Never push the rewritten history over `main` by accident: work in a fresh clone of `main`.
