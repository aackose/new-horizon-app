import { NextResponse } from "next/server";
import { getAvailability } from "@/lib/availability";

export const revalidate = 60;

/** Public, read-only availability feed used by the client to refresh the list and the map. */
export async function GET() {
  const availability = await getAvailability();
  return NextResponse.json(availability, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
