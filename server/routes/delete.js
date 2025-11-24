const express = require("express");
const router = express.Router();
const connectDB = require("../connect");

// ia toate colecțiile
router.get("/all", async (req, res) => {
  try {
    const db = await connectDB();

    const actori = await db.collection("actori").find().toArray();
    const manageri = await db.collection("manageri").find().toArray();
    const colaboratori = await db.collection("colaboratori").find().toArray();

    res.json({ actori, manageri, colaboratori });
  } catch (err) {
    console.error("Eroare:", err);
    res.status(500).json({ message: "Eroare server" });
  }
});

// ștergere după ID
router.delete("/:collection/:id", async (req, res) => {
  const { collection, id } = req.params;

  try {
    const db = await connectDB();

    await db.collection(collection).deleteOne({ _id: Number(id) });

    res.json({ success: true });
  } catch (err) {
    console.error("Eroare ștergere:", err);
    res.status(500).json({ success: false });
  }
});

module.exports = router;
