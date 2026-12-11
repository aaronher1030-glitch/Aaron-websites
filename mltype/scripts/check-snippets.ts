/**
 * Snippet integrity check.
 *
 *   bun run check:snippets
 *
 * 1. Each snippet has a unique id, a known topic, a task, and a note.
 * 2. Each code block follows the house style (4-space indent, no tabs,
 *    no trailing spaces, ASCII only, wrapped by hand).
 * 3. Each code block parses as Python, using the system `python`.
 */
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SNIPPETS } from "../src/data/snippets";
import { TOPICS } from "../src/data/topics";

const problems: string[] = [];
const ids = new Set<string>();
const topicIds = new Set(TOPICS.map((topic) => topic.id));
const dir = mkdtempSync(join(tmpdir(), "mltype-snippets-"));

function fail(snippetId: string, message: string) {
  problems.push(`${snippetId}: ${message}`);
}

for (const snippet of SNIPPETS) {
  if (ids.has(snippet.id)) fail(snippet.id, "duplicate id");
  ids.add(snippet.id);

  if (!topicIds.has(snippet.topic)) fail(snippet.id, `unknown topic "${snippet.topic}"`);
  if (!snippet.title.trim()) fail(snippet.id, "empty title");
  if (!snippet.task.trim()) fail(snippet.id, "empty task");
  if (!snippet.note.trim()) fail(snippet.id, "empty note");
  if (!snippet.code.trim()) fail(snippet.id, "empty code");

  if (snippet.code.includes("\t")) fail(snippet.id, "contains a tab");
  if (snippet.code.includes("\r")) fail(snippet.id, "contains a carriage return");
  if (snippet.code.endsWith("\n")) fail(snippet.id, "ends with a newline");
  if (/[^\x00-\x7F]/.test(snippet.code)) fail(snippet.id, "contains non-ASCII characters");
  if (/[ \t]+\n/.test(snippet.code)) fail(snippet.id, "has trailing whitespace");
  if (snippet.code.includes("```")) fail(snippet.id, "contains a code fence");
  if (snippet.code.split("\n").length > 20) fail(snippet.id, "longer than 20 lines");
  if (!snippet.code.includes("\n")) fail(snippet.id, "shorter than two lines");

  const longest = Math.max(...snippet.code.split("\n").map((line) => line.length));
  if (longest > 90) fail(snippet.id, `line too long (${longest} chars)`);

  writeFileSync(join(dir, `${snippet.id}.py`), `${snippet.code}\n`, "utf8");
}

for (const topic of TOPICS) {
  const count = SNIPPETS.filter((snippet) => snippet.topic === topic.id).length;
  if (count < 2) problems.push(`topic "${topic.id}" has only ${count} snippet(s)`);
}

const python = Bun.spawnSync(["python", "scripts/check_python.py", dir], {
  stdout: "pipe",
  stderr: "pipe",
});

const pythonOut = python.stdout.toString().trim();
const pythonErr = python.stderr.toString().trim();
if (pythonOut) console.log(pythonOut);
if (pythonErr) console.error(pythonErr);
if (python.exitCode !== 0) problems.push("python syntax check failed (see above)");

rmSync(dir, { recursive: true, force: true });

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

const byTopic = TOPICS.map(
  (topic) => `${topic.id}=${SNIPPETS.filter((s) => s.topic === topic.id).length}`,
).join(" ");
console.log(`\nOK: ${SNIPPETS.length} snippets across ${TOPICS.length} topics`);
console.log(`    ${byTopic}`);
