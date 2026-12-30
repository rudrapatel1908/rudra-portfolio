// RP visitor counter v1. Server-only. Never send Redis credentials to a browser.
const prefix = "rudra:{portfolio-v1}:";
const totalKey = prefix + "total";
const assign = `
local previous = redis.call('GET', KEYS[2])
if previous then return tonumber(previous) end
local attempts = redis.call('INCR', KEYS[3])
if attempts == 1 then redis.call('EXPIRE', KEYS[3], 60) end
if attempts > 120 then return -1 end
local number = redis.call('INCR', KEYS[1])
redis.call('SET', KEYS[2], number, 'EX', 86400)
return number`;

function reply(value: number | null, status = 200) {
  return Response.json({ value }, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin ||
      !request.headers.get("content-type")?.startsWith("application/json")) return reply(null, 403);
  const action = request.headers.get("x-portfolio-visit") || "";
  const reading = action === "total";
  if (!reading && !/^[a-f0-9]{32}$/.test(action)) return reply(null, 400);

  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token || (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"))
    return reply(null, 503);
  try {
    const endpoint = new URL(url);
    if (endpoint.protocol !== "https:" || !endpoint.hostname.endsWith(".upstash.io"))
      return reply(null, 503);
    const command = reading ? ["GET", totalKey] :
      ["EVAL", assign, 3, totalKey, prefix + "retry:" + action, prefix + "burst"];
    const response = await fetch(endpoint, {
      method: "POST", redirect: "error", cache: "no-store",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(command), signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return reply(null, 503);
    const data = await response.json();
    const n = Number(data.result);
    if (n === -1) return reply(null, 429);
    if (data.error || !Number.isSafeInteger(n) || n < 1) return reply(null, 503);
    return reply(n);
  } catch { return reply(null, 503); }
}
