import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set(["https://allhaildahking.netlify.app"]);
const allowedPostIds = new Set([
  "home-ai-council-2026-12-10",
  ...Array.from({ length: 13 }, (_, i) => `home-post-${String(i + 2).padStart(2, "0")}`),
]);
const MAX_BODY_BYTES = 8 * 1024;

const corsFor = (origin: string | null) => {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
  if (origin && allowedOrigins.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
};

const json = (body: Record<string, unknown>, status = 200, origin: string | null = null) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsFor(origin), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

const sha256 = async (value: string) => {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
};

// Supabase's edge gateway supplies X-Forwarded-For. Use its final hop rather
// than the first caller-controlled value, and reject missing/malformed identities.
const getTrustedClientIp = (request: Request): string | null => {
  const forwarded = request.headers.get("x-forwarded-for");
  if (!forwarded) return null;
  const candidate = forwarded.split(",").map((part) => part.trim()).filter(Boolean).at(-1) || "";
  const ipv4 = /^(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}$/;
  const ipv6 = /^[0-9a-f:]+$/i.test(candidate) && candidate.includes(":") && candidate.length <= 45;
  return ipv4.test(candidate) || ipv6 ? candidate : null;
};

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  if (origin && !allowedOrigins.has(origin)) {
    return json({ ok: false, error: "Origin not allowed." }, 403, null);
  }
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { ...corsFor(origin), ...(origin && allowedOrigins.has(origin) ? {} : {}) },
    });
  }
  if (request.method !== "POST") return json({ ok: false, error: "Method not allowed." }, 405, origin);

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) return json({ ok: false, error: "Request too large." }, 413, origin);

  const clientIp = getTrustedClientIp(request);
  if (!clientIp) return json({ ok: false, error: "Unable to verify request source." }, 400, origin);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
  let serviceKey: string | undefined;
  try {
    serviceKey = secretKeysRaw ? JSON.parse(secretKeysRaw).default : undefined;
  } catch {
    serviceKey = undefined;
  }
  const ipSecret = Deno.env.get("IP_HASH_SECRET");
  if (!supabaseUrl || !serviceKey || !ipSecret) {
    return json({ ok: false, error: "Server configuration is incomplete." }, 500, origin);
  }

  const db = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return json({ ok: false, error: "Request too large." }, 413, origin);
    }
    const payload: unknown = JSON.parse(rawBody);
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return json({ ok: false, error: "Invalid request body." }, 400, origin);
    }
    const body = payload as Record<string, unknown>;
    const action = typeof body.action === "string" ? body.action : "";
    const visitorId = typeof body.visitorId === "string" ? body.visitorId : "";
    const postId = typeof body.postId === "string" ? body.postId : "";

    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(visitorId)) {
      return json({ ok: false, error: "Invalid visitor." }, 400, origin);
    }
    if (action !== "summary" && action !== "like") {
      return json({ ok: false, error: "Unknown action." }, 400, origin);
    }
    if (action === "like" && !allowedPostIds.has(postId)) {
      return json({ ok: false, error: "Unknown post." }, 400, origin);
    }

    const [visitorHash, ipHash] = await Promise.all([
      sha256(`visitor:${visitorId}:${ipSecret}`),
      sha256(`ip:${clientIp}:${ipSecret}`),
    ]);

    const consumeLimit = async (name: string, limit: number, seconds: number) => {
      const { data, error } = await db.rpc("consume_portfolio_rate_limit", {
        p_ip_hash: ipHash,
        p_action: name,
        p_limit: limit,
        p_window_seconds: seconds,
      });
      if (error) throw error;
      return data === true;
    };

    if (action === "summary") {
      const requestedIds = Array.isArray(body.postIds) ? body.postIds : [];
      if (requestedIds.length > 30 || requestedIds.some((id) => typeof id !== "string" || !allowedPostIds.has(id))) {
        return json({ ok: false, error: "Invalid post list." }, 400, origin);
      }
      const ids = [...new Set(requestedIds as string[])];
      if (!await consumeLimit("summary", 120, 3600)) {
        return json({ ok: false, error: "Rate limit reached." }, 429, origin);
      }
      const { data, error } = await db.rpc("get_portfolio_summary", {
        p_post_ids: ids,
        p_visitor_hash: visitorHash,
      });
      if (error) throw error;
      return json({ ok: true, ...(data || { posts: {} }) }, 200, origin);
    }

    if (!await consumeLimit("like", 30, 3600)) {
      return json({ ok: false, error: "Rate limit reached." }, 429, origin);
    }
    const { data: existing, error: findError } = await db
      .from("portfolio_likes")
      .select("id")
      .eq("post_id", postId)
      .eq("visitor_hash", visitorHash)
      .maybeSingle();
    if (findError) throw findError;
    if (existing) {
      const { error } = await db.from("portfolio_likes").delete().eq("id", existing.id);
      if (error) throw error;
    } else {
      const { error } = await db.from("portfolio_likes").insert({
        post_id: postId, visitor_hash: visitorHash, ip_hash: ipHash,
      });
      if (error && error.code !== "23505") throw error;
    }
    return json({ ok: true, changed: true }, 200, origin);
  } catch (error) {
    console.error("portfolio-interactions:", error);
    return json({ ok: false, error: "The interaction could not be completed." }, 500, origin);
  }
});
