import { makeCookie, clearCookie } from "./_auth.js";

export default async function handler(req, res) {
  if (req.method === "DELETE") {
    res.setHeader("Set-Cookie", clearCookie());
    return res.status(200).json({ ok: true });
  }
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { password } = req.body || {};
  if (!process.env.ADMIN_PASSWORD || !process.env.AUTH_SECRET) {
    return res.status(500).json({ error: "Admin environment variables are not configured." });
  }
  if (typeof password !== "string" || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Incorrect admin password." });
  }
  res.setHeader("Set-Cookie", makeCookie());
  return res.status(200).json({ ok: true });
}