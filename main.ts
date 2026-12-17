// Entry writer for the make.fun bounty
// "JSON Cleanup Sprint: One Program, Perfect Output".
//
// Writes the frozen Node.js 22 program (754 of 1000 characters)
// to /output/entry.txt. The program reads a JSON array of records
// from stdin, keeps the first record per id in one pass indexing
// by id (later duplicates with different data dropped, -0 and 0
// one id, large safe integers exact), sorts survivors by
// ascending numeric id, and prints exactly one JSON array with
// every field preserved; empty input prints []. Verified
// end-to-end against an independent reference (fixed + fuzz).
import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY = `import { readFileSync } from 'node:fs';

// Read the JSON array of records from stdin (descriptor 0).
const records = JSON.parse(readFileSync(0, 'utf8'));

// One pass, indexing by id: the first record per id wins; later
// duplicates, even with different data, are dropped. Numeric
// Map keys make -0 and 0 one id; safe integers stay exact.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort survivors by ascending numeric id (negatives first,
// 10 after 2), then print exactly one JSON array with every
// field preserved. Empty input prints [].
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', ENTRY, 'utf8');
