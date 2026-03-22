const express = require("express");
const mongoose = require("mongoose");

const app = express();

// ✅ MongoDB Connection
mongoose.connect(
  "mongodb://studyuser:study123@ac-bjycjg3-shard-00-00.cm7vvxz.mongodb.net:27017,ac-bjycjg3-shard-00-01.cm7vvxz.mongodb.net:27017,ac-bjycjg3-shard-00-02.cm7vvxz.mongodb.net:27017/?ssl=true&replicaSet=atlas-qouvgv-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => {
  console.log("✅ MongoDB Connected");
})
.catch((err) => {
  console.log("❌ MongoDB Connection Error:");
  console.error(err);
});

// Test route
app.get("/", (req, res) => {
  res.send("Server + MongoDB working 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});