// Pure helper functions for working with task lists. Kept separate from React
// and Firebase so they are easy to test.

export const FILTERS = ["all", "active", "done"];

/** Returns the tasks that match the chosen filter: "all", "active" or "done". */
export function filterTasks(tasks, filter) {
  if (filter === "active") return tasks.filter((t) => !t.done);
  if (filter === "done") return tasks.filter((t) => t.done);
  return tasks;
}

/** Cleans up a task title typed by the user. Returns null if it is empty. */
export function cleanTitle(raw) {
  const title = String(raw ?? "").trim().replace(/\s+/g, " ");
  if (!title) return null;
  return title.slice(0, 200);
}

/** Counts how many tasks are not finished yet. */
export function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length;
}
