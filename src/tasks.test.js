import { describe, it, expect } from "vitest";
import { filterTasks, cleanTitle, countRemaining } from "./tasks.js";

const tasks = [
  { id: "1", title: "Write report", done: false },
  { id: "2", title: "Email professor", done: true },
  { id: "3", title: "Study for exam", done: false },
];

describe("filterTasks", () => {
  it("returns everything for 'all'", () => {
    expect(filterTasks(tasks, "all")).toHaveLength(3);
  });
  it("returns only unfinished tasks for 'active'", () => {
    expect(filterTasks(tasks, "active").map((t) => t.id)).toEqual(["1", "3"]);
  });
  it("returns only finished tasks for 'done'", () => {
    expect(filterTasks(tasks, "done").map((t) => t.id)).toEqual(["2"]);
  });
  it("handles an empty list", () => {
    expect(filterTasks([], "active")).toEqual([]);
  });
});

describe("cleanTitle", () => {
  it("trims and collapses whitespace", () => {
    expect(cleanTitle("  buy   milk  ")).toBe("buy milk");
  });
  it("rejects empty or whitespace-only titles", () => {
    expect(cleanTitle("   ")).toBeNull();
    expect(cleanTitle("")).toBeNull();
    expect(cleanTitle(undefined)).toBeNull();
  });
  it("limits titles to 200 characters", () => {
    expect(cleanTitle("a".repeat(500))).toHaveLength(200);
  });
});

describe("countRemaining", () => {
  it("counts unfinished tasks", () => {
    expect(countRemaining(tasks)).toBe(2);
  });
  it("is 0 for an empty list", () => {
    expect(countRemaining([])).toBe(0);
  });
});
