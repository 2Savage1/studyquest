import { describe, expect, it } from "vitest";

import {
  calculateLevel,
  calculateXP,
  completionPercentage,
  filterTasks,
} from "../utils/taskUtils";

const tasks = [
  {
    id: 1,
    title: "Nauka Vue",
    category: "Frontend",
    priority: "high",
    xp: 80,
    completed: true,
  },
  {
    id: 2,
    title: "Testy Vitest",
    category: "Testing",
    priority: "medium",
    xp: 60,
    completed: false,
  },
  {
    id: 3,
    title: "Deploy Netlify",
    category: "DevOps",
    priority: "low",
    xp: 40,
    completed: true,
  },
];

describe("taskUtils", () => {
  it("liczy zdobyte XP tylko z ukończonych zadań", () => {
    expect(calculateXP(tasks)).toBe(120);
  });

  it("liczy poziom na podstawie XP", () => {
    expect(calculateLevel(120)).toBe(2);
  });

  it("zwraca 0 procent dla pustej listy zadań", () => {
    expect(completionPercentage([])).toBe(0);
  });

  it("liczy procent ukończonych zadań", () => {
    expect(completionPercentage(tasks)).toBe(67);
  });

  it("filtruje ukończone zadania", () => {
    expect(filterTasks(tasks, "completed")).toHaveLength(2);
  });

  it("filtruje aktywne zadania", () => {
    expect(filterTasks(tasks, "active")).toHaveLength(1);
  });

  it("zwraca wszystkie zadania dla filtra all", () => {
    expect(filterTasks(tasks, "all")).toHaveLength(3);
  });
});