import { thisWeeksWorkouts } from "@/lib/types";
import type { Workout } from "@/lib/types";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numId = Number(id);
  const task = Number.isInteger(numId)
    ? thisWeeksWorkouts.find((t) => t.id === numId)
    : undefined;

  if (!task) {
    return Response.json({ error: "Task not found" }, { status: 404 });
  }

  return Response.json(task);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numId = Number(id);
  const task = Number.isInteger(numId)
    ? thisWeeksWorkouts.find((t) => t.id === numId)
    : undefined;

  if (!task) {
    return Response.json({ error: "Task not found" }, { status: 404 });
  }

  const body = (await request.json()) as Partial<Omit<Workout, "id">>;
  Object.assign(task, body);
  return Response.json(task);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numId = Number(id);
  const index = Number.isInteger(numId)
    ? thisWeeksWorkouts.findIndex((t) => t.id === numId)
    : -1;

  if (index === -1) {
    return Response.json({ error: "Task not found" }, { status: 404 });
  }

  thisWeeksWorkouts.splice(index, 1);
  return new Response(null, { status: 204 });
}
