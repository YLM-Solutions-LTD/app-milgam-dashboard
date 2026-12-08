import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const PENDING = "/workspace/.simplyvibe/input/pending-actions.json";
const TASKS = "/workspace/src/apps/milgam-dashboard/.agents/shared/tasks.json";
const FROZEN_ACTION_IDS = [583618, 584366, 584470, 584539, 584565, 584658, 584665];
const TASK_IDS = ["T-501", "T-502", "T-503", "T-504", "T-505"];

test("UAT-BATCH-001 acknowledges the frozen action order and all planned task workflows", async () => {
  const [pendingText, tasksText] = await Promise.all([readFile(PENDING, "utf8"), readFile(TASKS, "utf8")]);
  const pending = JSON.parse(pendingText);
  const tasks = JSON.parse(tasksText);
  assert.deepEqual(pending.actions.map((action) => action.id), FROZEN_ACTION_IDS);
  assert.deepEqual(tasks.tasks.map((task) => task.id), TASK_IDS);
  assert.equal(tasks.planRevision, 11);
});
