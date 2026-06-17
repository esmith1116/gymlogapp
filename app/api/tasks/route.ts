import { thisWeeksWorkouts } from "@/lib/types";

export async function GET() {
  return Response.json(thisWeeksWorkouts);
}
