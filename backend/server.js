require("dotenv").config();
console.log("DB NAME:", process.env.DB_NAME);

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* ================= DB INIT (REQUIRED) ================= */
const db = require("./src/models");

db.sequelize
  .sync() // ✅ VERY IMPORTANT (TEMPORARY)
  .then(() => {
    console.log("✅ Database synced");
  })
  .catch((err) => {
    console.error("❌ DB sync failed:", err);
  });

/* ================= ROUTES ================= */
const leadRoutes = require("./src/routes/leadRoutes");
const projectTypeRoutes = require("./src/routes/projectTypeRoutes");

app.use("/api/leads", leadRoutes);
app.use("/api/project-types", projectTypeRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/projects", require("./src/routes/projectRoutes"));
app.use("/api/projects-module", require("./src/routes/projectModuleRoutes"));


app.get("/", (req, res) => {
  res.send("Backend is running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
