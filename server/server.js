require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const config = require("./src/config");
const { connectDB } = require("./src/db/connect");
const authRoutes = require("./src/routes/authRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// routes
app.use("/api/auth", authRoutes);


app.get("/api/health", (req, res) => res.json({ status: "OK" }));

(async () => {
  try {
    await connectDB();
    console.log("MongoDB connected");

    app.listen(config.PORT, () => {
      console.log(`Server running at http://localhost:${config.PORT}`);
    });
  } catch (error) {
    console.error("Server start error:", error);
    process.exit(1);
  }
})();
