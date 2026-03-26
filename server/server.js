// ================= IMPORTS =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= MONGODB CONNECTION =================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Error:");
    console.error(err.message);
  });

// ================= TEST ROUTE =================
app.get("/", (req, res) => {
  res.send("🚀 Server + MongoDB working successfully!");
});

// ================= ROUTES =================
app.use("/api/study", require("./routes/studyRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

// ================= SERVER START =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});