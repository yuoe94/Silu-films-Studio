const db = require("./_db");
const PACK = { Silver: 25000, Gold: 55000, Platinum: 110000 };
const ADD = { "Instagram reel": 5000, "Drone shots": 8000, "Extra album": 6000, "Same-day edit": 7000 };
const s = (v, n = 200) => String(v || "").slice(0, n);
module.exports = async (req, res) => {
  try {
    const col = (await db()).collection("bookings");
    if (req.method === "POST") {
      const b = req.body || {};
      if (!PACK[b.pk] || !/^[^@\s]+@gmail\.com$/i.test(b.email || "") || !b.d || !b.name || !b.phone) return res.status(400).json({ error: "Invalid booking" });
      const addons = (Array.isArray(b.addons) ? b.addons : []).filter(a => ADD[a]);
      const total = PACK[b.pk] + addons.reduce((t, a) => t + ADD[a], 0); // price computed on the server
      const doc = { name: s(b.name, 80), phone: s(b.phone, 20), email: s(b.email, 100).toLowerCase(), ev: s(b.ev, 40), pk: b.pk, addons, venue: s(b.venue), note: s(b.note, 500), d: s(b.d, 10), total, advance: Math.round(total * 0.3), mode: b.mode === "online" ? "online" : "cash", status: b.mode === "online" ? "advance-paid" : "cash-pending", createdAt: new Date() };
      await col.insertOne(doc);
      return res.status(201).json({ ok: true });
    }
    if (req.method === "GET") {
      const email = s(req.query.email, 100).toLowerCase();
      if (!email) return res.status(400).json({ error: "email required" });
      return res.status(200).json(await col.find({ email }, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray());
    }
    res.status(405).end();
  } catch (e) { res.status(500).json({ error: "Database error" }); }
};
