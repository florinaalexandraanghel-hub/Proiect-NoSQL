const express = require("express");
const router = express.Router();
const connectDB = require("../connect");

// GET pentru dropdown-uri
router.get("/dropdowns", async (req, res) => {
  try {
    const db = await connectDB();

    const actori = await db.collection("actori").find().toArray();
    const colaboratori = await db.collection("colaboratori").find().toArray();
    const oferta = await db.collection("oferte").find().toArray().catch(() => []);

    const regizori = colaboratori.filter(c => c.pozitie === "regizor");
    const scenaristi = colaboratori.filter(c => c.pozitie === "scenarist");

    res.json({
      actori,
      regizori,
      scenaristi,
      oferta
    });
  } catch (err) {
    console.error("Eroare dropdown:", err);
    res.status(500).json({ message: "Eroare la afișarea listelor" });
  }
});

// POST pentru salvare auditie
router.post("/", async (req, res) => {
  const auditie = req.body;

  try {
    const db = await connectDB();
    const result = await db.collection("auditii").insertOne(auditie);

    res.json({ success: true, id: result.insertedId });
  } catch (err) {
    console.error("Eroare salvare:", err);
    res.status(500).json({ message: "Eroare la salvarea auditiilor" });
  }
});

module.exports = router;
