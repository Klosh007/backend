const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

/// 🔥 MONGODB CONNECT (CLEAN VERSION)
mongoose.connect(
  "mongodb://khushiloshali7_db_user:D3DzRaoIDF6j0El9@ac-ptiunqq-shard-00-00.jzht6xk.mongodb.net:27017,ac-ptiunqq-shard-00-01.jzht6xk.mongodb.net:27017,ac-ptiunqq-shard-00-02.jzht6xk.mongodb.net:27017/travelDB?ssl=true&replicaSet=atlas-1tyt23-shard-0&authSource=admin"
)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));


/// 📦 ROUTES
const postRoutes = require("./routes/postRoutes");
const authRoutes = require("./routes/authRoutes"); // 👈 NEW

app.use("/posts", postRoutes);
app.use("/auth", authRoutes); // 👈 NEW


/// 🧪 TEST
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});


/// 🚀 SERVER START
app.listen(3000, "0.0.0.0", () => {
  console.log("🚀 Server running on http://localhost:3000");
});