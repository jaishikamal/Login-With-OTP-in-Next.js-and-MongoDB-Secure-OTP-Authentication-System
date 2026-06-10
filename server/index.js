const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use("/auth", authRoutes);

mongoose
  .connect("mongodb://localhost:27017/login_validation")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
