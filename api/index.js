// Server-side relay: the browser only ever talks to /api on your own domain.
// The real backend address stays on the server (optionally in the SAM_API environment variable).
module.exports = async function handler(req, res) {
  const target = process.env.SAM_API || "https://xdnskokmzskynflyixkm.supabase.co/functions/v1/sam-web";
  const name = new URL(req.url, "http://local").searchParams.get("api") || "";
  if (!/^[a-z_]{2,30}$/.test(name)) { res.statusCode = 404; return res.end(); }
  let raw = "";
  if (req.method !== "GET") {
    if (typeof req.body === "string") raw = req.body;
    else if (req.body && typeof req.body === "object") raw = JSON.stringify(req.body);
    else { const chunks = []; for await (const c of req) chunks.push(c); raw = Buffer.concat(chunks).toString("utf8"); }
  }
  try {
    const r = await fetch(target + "?api=" + name, {
      method: req.method === "GET" ? "GET" : "POST",
      headers: { "content-type": "application/json", ...(req.headers.authorization ? { authorization: req.headers.authorization } : {}) },
      body: req.method === "GET" ? undefined : raw || "{}",
      signal: AbortSignal.timeout(28000),
    });
    const text = await r.text();
    res.statusCode = r.status;
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.setHeader("cache-control", "no-store");
    res.end(text);
  } catch (e) {
    res.statusCode = 502;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ error: "server" }));
  }
};
