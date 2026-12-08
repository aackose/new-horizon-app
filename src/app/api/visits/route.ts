import { NextResponse, type NextRequest } from "next/server";
import { parseVisitRequest } from "@/lib/visits";

export const dynamic = "force-dynamic";

const MAX_BYTES = 4000;

/**
 * Receives a visit or waitlist request.
 * With VISITS_WEBHOOK_URL set, the validated request is forwarded there and the
 * response says it was delivered. Without it, nothing is stored on the server and
 * the response says so, so the client can tell the visitor to call.
 */
export async function POST(request: NextRequest) {
  // Only accept posts from this site's own pages.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return NextResponse.json({ error: "Cross-site requests are not accepted." }, { status: 403 });
  }
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return NextResponse.json({ error: "Send JSON." }, { status: 415 });
  }

  const text = await request.text();
  if (text.length > MAX_BYTES) return NextResponse.json({ error: "Request too large." }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body === "object" && body !== null && (body as Record<string, unknown>).company) {
    return NextResponse.json({ delivered: false }, { status: 200 });
  }

  const parsed = parseVisitRequest(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 422 });

  const webhook = process.env.VISITS_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ delivered: false }, { status: 202 });

  try {
    const token = process.env.VISITS_WEBHOOK_TOKEN;
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ ...parsed.value, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ delivered: true }, { status: 201 });
  } catch (error) {
    console.error("[visits] forwarding failed:", error);
    return NextResponse.json({ delivered: false }, { status: 202 });
  }
}
