import { notFound } from "next/navigation";
import { headers } from "next/headers";
import type { Workout } from "@/lib/types";

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const headersList = await headers();
  const host = headersList.get("host");
  const protocol = host?.startsWith("localhost") ? "http" : "https";

  const res = await fetch(`${protocol}://${host}/api/tasks/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  const task: Workout = await res.json();

  return (
    <>
      <style>{`
        .detail-page {
          max-width: 640px;
          margin: 0 auto;
          padding: 2rem;
        }
        .detail-page h1 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
        }
        .detail-table {
          width: 100%;
          border-collapse: collapse;
        }
        .detail-table th,
        .detail-table td {
          text-align: left;
          padding: 0.6rem 0.75rem;
          border-bottom: 1px solid #e5e5e5;
          font-size: 0.95rem;
        }
        .detail-table th {
          width: 40%;
          color: #6b6b6b;
          font-weight: 500;
        }
        .status-badge {
          display: inline-block;
          text-transform: capitalize;
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
        }
        .status-todo  { background: #f1f5f9; color: #475569; }
        .status-doing { background: #fef3c7; color: #b45309; }
        .status-done  { background: #dcfce7; color: #15803d; }
      `}</style>
      <div className="detail-page">
        <h1>{task.exercise}</h1>
        <table className="detail-table">
          <tbody>
            <tr>
              <th scope="row">Status</th>
              <td>
                <span className={`status-badge status-${task.status}`}>
                  {task.status}
                </span>
              </td>
            </tr>
            <tr>
              <th scope="row">Category</th>
              <td style={{ textTransform: "capitalize" }}>{task.category}</td>
            </tr>
            <tr>
              <th scope="row">Due date</th>
              <td>{task.date}</td>
            </tr>
            <tr>
              <th scope="row">Sets</th>
              <td>{task.sets}</td>
            </tr>
            <tr>
              <th scope="row">Reps / Duration</th>
              <td>{task.repsOrDuration}</td>
            </tr>
            <tr>
              <th scope="row">Weight</th>
              <td>{task.weight}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
