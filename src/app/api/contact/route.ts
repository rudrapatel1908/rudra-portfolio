// Only the server chooses the destination and sender.
const topics = new Set([
  "Project collaboration", "Internship or role", "Research", "Hackathon", "Just saying hello",
]);

// Best-effort limits for a single running instance. Set an edge rate limit before public launch.
let windowStart = 0;
let attempts = 0;
const senders = new Map<string, number>();
function limited(reply: string) {
  const now = Date.now();
  if (now - windowStart >= 60_000) {
    windowStart = now;
    senders.clear();
    attempts = 0;
  }
  const key = reply.toLowerCase();
  const n = senders.get(key) ?? 0;
  if (n >= 3 || attempts >= 15) return true;
  senders.set(key, n + 1);
  attempts++;
  return false;
}

function fail(status: number) {
  return Response.json({ ok: false }, { status });
}

async function readPayload(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 8192) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode()) as unknown;
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return fail(415);
  if (Number(request.headers.get("content-length")) > 8192) return fail(413);
  const body = await readPayload(request).catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400);
  const data = body as Record<string, unknown>;
  const field = (name: string) => {
    const value = data[name];
    return typeof value === "string" ? value.trim() : "";
  };
  const sender = field("sender");
  const reply = field("reply");
  const topic = field("topic");
  const message = field("message");
  const id = field("id");
  if (
    field("website") || !sender || sender.length > 60 || /[\r\n]/.test(sender) ||
    reply.length > 120 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(reply) ||
    !topics.has(topic) || !message || message.length > 500 ||
    !/^[a-f0-9-]{36}$/i.test(id)
  ) return fail(400);

  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return fail(503);
  if (limited(reply)) return fail(429);

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "Idempotency-Key": "portfolio/" + id,
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM?.trim() || "Rudra Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO?.trim() || "patelrudra254@gmail.com"],
        reply_to: reply,
        subject: "[Portfolio] " + topic,
        text: ["From: " + sender, "Reply: " + reply, "Topic: " + topic, "", message].join("\n"),
      }),
    });
    if (!result.ok) return fail(result.status === 429 ? 429 : 502);
    const receipt = await result.json();
    if (typeof receipt?.id !== "string" || !receipt.id) return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
