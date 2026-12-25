// Usage: MONGODB_URI="mongodb+srv://..." node scripts/seed.js
const { MongoClient } = require("mongodb");
const list = [["Bride & groom","Wedding"],["Golden autumn cake","Birthday"],["Ring ceremony","Wedding"],["Rose and love note","Anniversary"],["Taj Mahal silhouette","Pre-wedding"],["Mehendi and a promise","Wedding"],["Confetti celebration","Birthday"],["Anniversary dessert","Anniversary"],["Make a wish","Birthday"]];
(async () => {
  const c = await new MongoClient(process.env.MONGODB_URI).connect();
  const col = c.db(process.env.MONGODB_DB || "silufilms").collection("photos");
  await col.deleteMany({});
  await col.insertMany(list.map((x, i) => ({ t: x[0], c: x[1], u: `images/photo${i + 1}.jpg`, order: i + 1 })));
  console.log("Seeded", list.length, "photos");
  await c.close();
})();
