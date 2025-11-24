const express = require("express");
const router = express.Router();
const connectDB = require("../connect");

// POST pentru adăugarea unui document într-o colecție
router.post("/:collection", async (req, res) => {
  const collectionName = req.params.collection;
  const data = req.body;

  try {
    const db = await connectDB();


    const result = await db.collection(collectionName).insertOne(data);

    res.json({
      success: true,
      message: "Date salvate!",
      id: result.insertedId,
    });
  } catch (err) {
    console.error("Eroare inserare:", err);
    res.status(500).json({
      success: false,
      message: "Eroare server",
      error: err.message, 
    });
  }
});

module.exports = router;
