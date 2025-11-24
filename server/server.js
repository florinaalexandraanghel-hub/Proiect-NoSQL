require('dotenv').config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./connect"); // SCHIMBĂ AICI - era ./db, acum e ./connect
const adaugareInregistrariRoutes = require("./routes/adaugareInregistrari");
const auditiiRoutes = require("./routes/auditii");
const deleteRoutes = require("./routes/delete");

const app = express();
app.use(cors());
app.use(express.json());

// toate rutele
app.use("/api", adaugareInregistrariRoutes);
app.use("/api/auditii", auditiiRoutes);
app.use("/api/delete", deleteRoutes);

const PORT = process.env.PORT || 5000;

// Conectează la DB și apoi pornește serverul
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Serverul rulează pe portul ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Nu s-a putut conecta la baza de date:", err);
    process.exit(1);
  });