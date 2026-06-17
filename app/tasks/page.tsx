import { headers } from "next/headers";
import type { Workout } from "@/lib/types";
import TaskView from "./TaskView";

export default async function TasksPage() {
  const headersList = await headers();
  const host = headersList.get("host");
  const protocol = host?.startsWith("localhost") ? "http" : "https";

  const res = await fetch(`${protocol}://${host}/api/tasks`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch tasks: ${res.status}`);
  }

  const tasks: Workout[] = await res.json();

  return <TaskView tasks={tasks} />;
}
