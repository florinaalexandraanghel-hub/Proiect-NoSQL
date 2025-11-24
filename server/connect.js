require('dotenv').config(); // Adaugă asta la început!
const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI; // Folosește URI-ul din .env
const client = new MongoClient(uri);

async function connectDB() {
  try {
    await client.connect();
    console.log("Conectat la MongoDB Atlas!");
    return client.db("companie"); // Numele bazei de date
  } catch (err) {
    console.error("Eroare conectare DB:", err);
    throw err;
  }
}

module.exports = connectDB;