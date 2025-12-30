console.log("🔥 APP.JS EJECUTÁNDOSE");

const express = require("express");
const cors = require("cors");

const alumnosRoutes = require("./routes/alumnos.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Gestión de Alumnos funcionando");
});

app.use("/alumnos", alumnosRoutes);

module.exports = app;
