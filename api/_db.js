const { MongoClient } = require("mongodb");
let client;
module.exports = async function db() {
  if (!client) client = new MongoClient(process.env.MONGODB_URI).connect();
  return (await client).db(process.env.MONGODB_DB || "silufilms");
};
