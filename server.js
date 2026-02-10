import express from "express";
import fundAnalysisRoutes from "./src/routes/fundAnalysisRoutes.js";

const app = express();
app.use(express.json());

app.use("/api/fund-analysis", fundAnalysisRoutes);

app.get("/", (req, res) => {
  res.send("Fundex backend running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
