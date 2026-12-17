# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun bounty](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/coffteaaa03/json-cleanup-sprint/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/coffteaaa03/json-cleanup-sprint/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the [make.fun bounty](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
"JSON Cleanup Sprint: One Program, Perfect Output": one short
Node.js 22 program (754 of 1000 characters) written by `main.ts`
to `/output/entry.txt`.

## The program

- Reads a JSON array of records from stdin (descriptor 0).
- One pass indexing by id in a `Map`: the first record per id
  wins; a later duplicate, even with different data, is dropped.
  Numeric keys make `-0` and `0` one id and keep large safe
  integers exact.
- Survivors sorted by ascending numeric id (negatives first,
  10 after 2, never string order).
- Prints exactly one JSON array to stdout, every field of each
  surviving record preserved; empty input prints `[]`.
  Standard library only, no logging or extra output.

## Verification

- 7 candidate mechanisms (Map/Set/object/reduce/sort-first and
  variants) all passed a 10-case fixed suite and 300 fuzz cases
  against an independent reference; sort-first was ~10x slower
  on 200k records because it sorts duplicates too.
- The frozen entry, run end-to-end stdin-to-stdout, matched the
  reference on 10 fixed cases (empty, duplicate with different
  data, negatives, opposite large safe integers, `-0`/`0`,
  nested fields, whitespace, unicode) and 200 fuzz cases, and
  cleaned 300k records in ~0.4s including Node startup.
