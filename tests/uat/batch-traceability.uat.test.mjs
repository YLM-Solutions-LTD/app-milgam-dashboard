import assert from "node:assert/strict";
import test from "node:test";
import { readdir, readFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const PENDING = "/workspace/.simplyvibe/input/pending-actions.json";
const TASKS = "/workspace/src/apps/milgam-dashboard/.agents/shared/tasks.json";
const PLAN = "/workspace/src/apps/milgam-dashboard/.agents/shared/plan.md";
const TEST_ROOT = "/workspace/src/apps/milgam-dashboard/tests/uat";
const FROZEN_ACTION_IDS = [583618, 584366, 584470, 584539, 584565, 584658, 584665];
const TASK_IDS = ["T-501", "T-502", "T-503", "T-504", "T-505"];

test("UAT-BATCH-001 acknowledges the frozen action order and all planned task workflows", async () => {
  const [pendingText, tasksText, planText] = await Promise.all([readFile(PENDING, "utf8"), readFile(TASKS, "utf8"), readFile(PLAN, "utf8")]);
  const pending = JSON.parse(pendingText);
  const tasks = JSON.parse(tasksText);
  assert.deepEqual(pending.actions.map((action) => action.id), FROZEN_ACTION_IDS);
  assert.deepEqual(tasks.tasks.map((task) => task.id), TASK_IDS);
  const planRevision = Number(planText.match(/revision\s+(\d+)/i)?.[1]);
  assert.ok(Number.isInteger(planRevision) && planRevision > 0, "shared plan must declare a positive revision");
  assert.equal(tasks.planRevision, planRevision, "task board must match the shared plan revision");

  async function inventory(root) {
    const result = [];
    for (const entry of await readdir(root, { withFileTypes: true })) {
      const full = join(root, entry.name);
      if (entry.isDirectory()) result.push(...await inventory(full));
      else result.push(full);
    }
    return result;
  }
  const files = await inventory(TEST_ROOT);
  const supported = /\.(test|spec)\.(js|mjs|cjs)$/;
  const testFiles = files.filter((file) => supported.test(file));
  assert.ok(files.length > 0, "authorized UAT inventory must not be empty");
  assert.ok(testFiles.length > 0, "authorized UAT inventory must contain supported test files");
  assert.ok(testFiles.every((file) => supported.test(file)), "every discovered UAT test file must use a supported test extension");
  assert.ok(testFiles.every((file) => { const resolved = resolve(file); const rel = relative(resolve(TEST_ROOT), resolved); return rel && !rel.startsWith("../") && !rel.startsWith("..\\") && !rel.startsWith("/"); }), "every discovered UAT test file must remain under the authorized root");
  assert.ok(testFiles.some((file) => file.endsWith("batch-traceability.uat.test.mjs")), "complete inventory must include batch traceability");
  assert.ok(testFiles.some((file) => file.endsWith("uat-tester-cycle-3.test.mjs")), "complete inventory must include the current cycle runner");
});
