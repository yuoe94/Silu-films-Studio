const db = require("./_db");
module.exports = async (req, res) => {
  try {
    const photos = await (await db()).collection("photos").find({}, { projection: { _id: 0 } }).sort({ order: 1 }).toArray();
    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate");
    res.status(200).json(photos);
  } catch (e) { res.status(500).json({ error: "Database error" }); }
};
