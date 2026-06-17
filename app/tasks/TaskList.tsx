'use client'

import { useRef, useState } from "react";
import Link from "next/link";
import type { Workout } from "@/lib/types";

const STATUS_COLOR: Record<string, string> = {
  todo: "#94a3b8",
  doing: "#f59e0b",
  done:  "#22c55e",
};

interface Props {
  tasks: Workout[];
  onUpdate: (id: number, patch: Partial<Workout>) => void;
  onDelete: (id: number) => void;
  onReorder: (reordered: Workout[]) => void;
}

export default function TaskList({ tasks, onUpdate, onDelete, onReorder }: Props) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");
  const dragIndex = useRef<number | null>(null);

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

  function handleDragStart(index: number) {
    dragIndex.current = index;
  }

  function handleDrop(dropIndex: number) {
    if (dragIndex.current === null || dragIndex.current === dropIndex) return;
    const next = [...tasks];
    const [moved] = next.splice(dragIndex.current, 1);
    next.splice(dropIndex, 0, moved);
    dragIndex.current = null;
    onReorder(next);
  }

  return (
    <>
      <style>{`
        .tl-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .tl-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
          cursor: grab;
          user-select: none;
        }
        .tl-row:active { cursor: grabbing; }
        .tl-row.drag-over {
          border-color: #a3a3a3;
          background: #fafafa;
        }
        .tl-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .tl-title {
          flex: 1;
          font-weight: 600;
          font-size: 0.95rem;
        }
        .tl-edit-input {
          flex: 1;
          font-size: 0.95rem;
          font-weight: 600;
          padding: 0.15rem 0.4rem;
          border: 1px solid #d4d4d4;
          border-radius: 4px;
          outline: none;
        }
        .tl-edit-input:focus { border-color: #171717; }
        .tl-category {
          font-size: 0.8rem;
          color: #525252;
          text-transform: capitalize;
          white-space: nowrap;
        }
        .tl-date {
          font-size: 0.8rem;
          color: #6b6b6b;
          white-space: nowrap;
        }
        .tl-actions {
          display: flex;
          gap: 0.25rem;
          flex-shrink: 0;
        }
        .tl-btn {
          background: none;
          border: 1px solid #e5e5e5;
          border-radius: 4px;
          padding: 0.2rem 0.5rem;
          font-size: 0.75rem;
          cursor: pointer;
          color: #525252;
        }
        .tl-btn:hover { background: #f5f5f5; }
        .tl-btn.save {
          background: #171717;
          color: #fff;
          border-color: #171717;
        }
        .tl-btn.save:hover { background: #333; }
        .tl-btn.delete:hover {
          background: #fee2e2;
          border-color: #fca5a5;
          color: #b91c1c;
        }
      `}</style>
      <div className="tl-list">
        {tasks.map((task, index) => (
          <div
            key={task.id}
            className="tl-row"
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
          >
            <span
              className="tl-dot"
              style={{ background: STATUS_COLOR[task.status] }}
            />

            {editingId === task.id ? (
              <>
                <input
                  className="tl-edit-input"
                  value={editValue}
                  autoFocus
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={() => commitEdit(task.id)}
                  onKeyDown={(e) => handleKeyDown(e, task.id)}
                />
                <div className="tl-actions">
                  <button className="tl-btn save" onMouseDown={() => commitEdit(task.id)}>
                    Save
                  </button>
                  <button className="tl-btn" onMouseDown={() => setEditingId(null)}>
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href={`/tasks/${task.id}`}
                  prefetch={false}
                  className="tl-title"
                  onDoubleClick={(e) => { e.preventDefault(); startEdit(task); }}
                >
                  {task.exercise}
                </Link>
                <span className="tl-category">{task.category}</span>
                <span className="tl-date">{task.date}</span>
                <div className="tl-actions">
                  <button className="tl-btn" onClick={() => startEdit(task)}>
                    Edit
                  </button>
                  <button className="tl-btn delete" onClick={() => onDelete(task.id)}>
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
