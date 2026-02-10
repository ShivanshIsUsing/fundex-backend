import express from "express";
import { analyzeFund } from "../controllers/fundAnalysisController.js";

const router = express.Router();

router.post("/analyze-fund", analyzeFund);

export default router;
