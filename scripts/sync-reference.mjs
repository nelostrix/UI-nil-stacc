// Publish only the SDK example. Never copy a partner's run or billing data into public/.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const studio = resolve(process.argv[2] || "../NELO-Studio");
const input = path => JSON.parse(readFileSync(resolve(studio, path), "utf8"));
const reference = input("docs/benchmarks/arm-pilot.json");
const run = input(".nelo/pilots/reference/run.json");
assert.equal(run.schema, "nelo.arm-pilot.v2");
assert.equal(run.model_id, "27677f8a45ae6709032208a21b98e062e922e74794bcd6f3ca52f7d3eabfb005");
assert.equal(run.rss_sha256, reference.rss_sha256);
assert.equal(run.selected, reference.selected);
assert.deepEqual(run.held_out, reference.held_out_80);
const hash = value => createHash("sha256").update(value).digest("hex");
assert.equal(hash(run.rows.map(row => hash(JSON.stringify(row))).join("\n")), reference.results_sha256);
assert.equal(hash(JSON.stringify(run.rows.map(row => row.target_m))), reference.targets_sha256);
assert.equal(run.rows.length, 100);
const points = run.rows.slice(20).map(row => {
    const [x, y, z] = row.target_m.map(m => Math.round(m * 1000));
    const [pd, bias] = row.trials.map(t => ({
        pass: row.eligible.includes(t.profile),
        error: +(t.error_m * 1000).toFixed(2),
        settled: t.settled_s,
    }));
    return { x, y, z, pd, bias };
});
const data = { version: run.rows[0].engine_version, results: reference.results_sha256, points };
writeFileSync("src/data/arm-reference.json", JSON.stringify(data, null, 2) + "\n");
console.log("Synced 80 verified demo targets.");
