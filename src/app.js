const express = require("express");
const cors = require("cors");

const recommendRoutes = require("./routes/recommendRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", recommendRoutes);

module.exports = app;
