'use client'

import { useState } from "react";
import Link from "next/link";
import type { Workout, WorkoutStatus } from "@/lib/types";

const COLUMNS: { status: WorkoutStatus; label: string }[] = [
  { status: "todo",  label: "To do"       },
  { status: "doing", label: "In progress" },
  { status: "done",  label: "Done"        },
];

interface Props {
  tasks: Workout[];
  onUpdate: (id: number, patch: Partial<Workout>) => void;
  onDelete: (id: number) => void;
}

export default function TaskBoard({ tasks, onUpdate, onDelete }: Props) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");

  function startEdit(task: Workout) {
    setEditingId(task.id);
    setEditValue(task.exercise);
  }

  function commitEdit(id: number) {
    const trimmed = editValue.trim();
    if (trimmed) onUpdate(id, { exercise: trimmed });
    setEditingId(null);
  }

  function handleKeyDown(e: React.KeyboardEvent, id: number) {
    if (e.key === "Enter") commitEdit(id);
    if (e.key === "Escape") setEditingId(null);
  }

  return (
    <>
      <style>{`
        .tb-board {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          align-items: start;
        }
        .tb-col {
          background: #f5f5f5;
          border-radius: 10px;
          padding: 1rem;
        }
        .tb-col-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #525252;
          margin-bottom: 0.75rem;
        }
        .tb-col-count {
          background: #e5e5e5;
          border-radius: 999px;
          padding: 0.1rem 0.5rem;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .tb-cards {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .tb-card {
          background: #ffffff;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
          padding: 0.75rem;
        }
        .tb-card-title {
          font-weight: 600;
          font-size: 0.95rem;
          margin-bottom: 0.4rem;
          display: block;
        }
        .tb-edit-input {
          width: 100%;
          font-size: 0.95rem;
          font-weight: 600;
          padding: 0.15rem 0.4rem;
          border: 1px solid #d4d4d4;
          border-radius: 4px;
          outline: none;
          margin-bottom: 0.4rem;
          box-sizing: border-box;
        }
        .tb-edit-input:focus { border-color: #171717; }
        .tb-card-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          font-size: 0.8rem;
          color: #6b6b6b;
        }
        .tb-card-category {
          background: #f0f0f0;
          border-radius: 4px;
          padding: 0.1rem 0.4rem;
          text-transform: capitalize;
        }
        .tb-card-actions {
          display: flex;
          gap: 0.25rem;
          margin-top: 0.5rem;
        }
        .tb-btn {
          background: none;
          border: 1px solid #e5e5e5;
          border-radius: 4px;
          padding: 0.15rem 0.45rem;
          font-size: 0.72rem;
          cursor: pointer;
          color: #525252;
        }
        .tb-btn:hover { background: #f5f5f5; }
        .tb-btn.save {
          background: #171717;
          color: #fff;
          border-color: #171717;
        }
        .tb-btn.save:hover { background: #333; }
        .tb-btn.delete:hover {
          background: #fee2e2;
          border-color: #fca5a5;
          color: #b91c1c;
        }
        .tb-empty {
          font-size: 0.85rem;
          color: #a3a3a3;
          text-align: center;
          padding: 1rem 0;
        }
      `}</style>
      <div className="tb-board">
        {COLUMNS.map(({ status, label }) => {
          const cards = tasks.filter((t) => t.status === status);
          return (
            <div key={status} className="tb-col">
              <div className="tb-col-header">
                {label}
                <span className="tb-col-count">{cards.length}</span>
              </div>
              <div className="tb-cards">
                {cards.length === 0 ? (
                  <p className="tb-empty">Nothing here</p>
                ) : (
                  cards.map((task) => (
                    <div key={task.id} className="tb-card">
                      {editingId === task.id ? (
                        <>
                          <input
                            className="tb-edit-input"
                            value={editValue}
                            autoFocus
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => commitEdit(task.id)}
                            onKeyDown={(e) => handleKeyDown(e, task.id)}
                          />
                          <div className="tb-card-actions">
                            <button className="tb-btn save" onMouseDown={() => commitEdit(task.id)}>
                              Save
                            </button>
                            <button className="tb-btn" onMouseDown={() => setEditingId(null)}>
                              Cancel
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <Link
                            href={`/tasks/${task.id}`}
                            prefetch={false}
                            className="tb-card-title"
                            onDoubleClick={(e) => { e.preventDefault(); startEdit(task); }}
                          >
                            {task.exercise}
                          </Link>
                          <div className="tb-card-meta">
                            <span className="tb-card-category">{task.category}</span>
                            <span>{task.date}</span>
                            <span>{task.sets} sets · {task.repsOrDuration}</span>
                          </div>
                          <div className="tb-card-actions">
                            <button className="tb-btn" onClick={() => startEdit(task)}>
                              Edit
                            </button>
                            <button className="tb-btn delete" onClick={() => onDelete(task.id)}>
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
