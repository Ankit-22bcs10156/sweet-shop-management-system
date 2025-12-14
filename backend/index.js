const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/sweets", require("./routes/sweetRoutes"));

// connect database
connectDB();

// test route
app.get("/", (req, res) => {
  res.send("Sweet Shop API Running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// ✅ ADD THIS LINE (ONLY THIS LINE)
module.exports = app;
