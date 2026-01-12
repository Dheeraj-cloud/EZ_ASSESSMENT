import type { Column } from "../types/kanban.type";

export const initialKanbanData: Column[] = [
  {
    id: "todo",
    title: "Todo",
    cards: [
      { id: "t1", title: "Create initial project plan" },
      { id: "t2", title: "Design landing page" },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    cards: [{ id: "p1", title: "Implement authentication" }],
  },
  {
    id: "done",
    title: "done",
    cards: [{ id: "d1", title: "Set up repository" }],
  },
];
