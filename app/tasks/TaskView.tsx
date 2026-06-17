'use client'

import { useEffect, useRef, useState } from "react";
import type { Workout } from "@/lib/types";
import TaskList from "./TaskList";
import TaskBoard from "./TaskBoard";

const LS_KEY = "gymlog-tasks";

type FilterValue = "all" | "todo" | "doing" | "done";
type SortValue = "priority" | "due" | "recent";
type ViewValue = "list" | "board";

function applyFilterAndSort(
  tasks: Workout[],
  filter: FilterValue,
  sort: SortValue
): Workout[] {
  const filtered =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const sorted = [...filtered];
  if (sort === "due") {
    sorted.sort((a, b) => a.date.localeCompare(b.date));
  } else if (sort === "recent") {
    sorted.sort((a, b) => b.date.localeCompare(a.date));
  }
  // "priority" keeps original order
  return sorted;
}

export default function TaskView({ tasks: initialTasks }: { tasks: Workout[] }) {
  const [tasks, setTasks] = useState<Workout[]>(initialTasks);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [sort, setSort] = useState<SortValue>("priority");
  const [view, setView] = useState<ViewValue>("list");

  // firstRender guard: prevents the write effect from clobbering localStorage
  // before the read effect has had a chance to hydrate state. Effects run in
  // declaration order, so the read effect always fires first on mount.
  const firstRender = useRef(true);

  useEffect(() => {
    const stored = localStorage.getItem(LS_KEY);
    if (stored) {
      try {
        setTasks(JSON.parse(stored));
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    localStorage.setItem(LS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function handleUpdate(id: number, patch: Partial<Workout>) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
  }

  function handleDelete(id: number) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    fetch(`/api/tasks/${id}`, { method: "DELETE" });
  }

  function handleReorder(reordered: Workout[]) {
    const reorderedIds = new Set(reordered.map((t) => t.id));
    const rest = tasks.filter((t) => !reorderedIds.has(t.id));
    setTasks([...reordered, ...rest]);
  }

  const visible = applyFilterAndSort(tasks, filter, sort);

  return (
    <>
      <style>{`
        .tasks-page {
          max-width: 960px;
          margin: 0 auto;
          padding: 2rem;
        }
        .tasks-page h1 {
          font-size: 2rem;
          margin-bottom: 1.25rem;
        }
        .controls {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }
        .control-group {
          display: flex;
          gap: 0.25rem;
        }
        .control-btn {
          background: none;
          border: 1px solid #d4d4d4;
          border-radius: 6px;
          padding: 0.3rem 0.75rem;
          font-size: 0.85rem;
          cursor: pointer;
          text-transform: capitalize;
          color: #525252;
        }
        .control-btn:hover {
          background: #f5f5f5;
        }
        .control-btn.active {
          background: #171717;
          color: #ffffff;
          border-color: #171717;
        }
        .tv-empty {
          color: #6b6b6b;
          font-size: 0.95rem;
        }
      `}</style>
      <div className="tasks-page">
        <h1>All Workouts</h1>

        <div className="controls">
          <div className="control-group">
            {(["all", "todo", "doing", "done"] as FilterValue[]).map((f) => (
              <button
                key={f}
                className={`control-btn${filter === f ? " active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="control-group">
            {(["priority", "due", "recent"] as SortValue[]).map((s) => (
              <button
                key={s}
                className={`control-btn${sort === s ? " active" : ""}`}
                onClick={() => setSort(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="control-group">
            {(["list", "board"] as ViewValue[]).map((v) => (
              <button
                key={v}
                className={`control-btn${view === v ? " active" : ""}`}
                onClick={() => setView(v)}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="tv-empty">No workouts match this filter.</p>
        ) : view === "board" ? (
          <TaskBoard tasks={visible} onUpdate={handleUpdate} onDelete={handleDelete} />
        ) : (
          <TaskList
            tasks={visible}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            onReorder={handleReorder}
          />
        )}
      </div>
    </>
  );
}
