import {performance} from "node:perf_hooks"

import TestProfiler from "../src/node/test-profiler.js"

const queryCount = Number(process.env.PROFILER_BENCH_QUERIES ?? 200_000)
const runCount = 5

for (const familyCount of [1, 10_000]) {
  const elapsedRunsMs = []
  for (let run = 0; run < runCount; run += 1) {
    const profiler = new TestProfiler({
      contextAdapter: {current: () => undefined, run: (_context, callback) => callback()},
      projectDirectory: process.cwd()
    })
    const context = {profiler, active: true, attempt: undefined, span: undefined, filePath: undefined}
    const startedAt = performance.now()

    for (let index = 0; index < queryCount; index += 1) {
      profiler.recordDatabaseQuery(context, {
        durationMs: (index % 17) / 10,
        failed: false,
        sqlFingerprint: `sha256:${index % familyCount}`,
        sqlOperation: "SELECT"
      })
    }
    elapsedRunsMs.push(performance.now() - startedAt)
  }

  const sortedRunsMs = [...elapsedRunsMs].sort((a, b) => a - b)
  const medianElapsedMs = sortedRunsMs[Math.floor(sortedRunsMs.length / 2)]
  console.log(JSON.stringify({familyCount, queryCount, runCount, medianElapsedMs: Number(medianElapsedMs.toFixed(2)), medianQueriesPerSecond: Math.round(queryCount * 1000 / medianElapsedMs)}))
}
