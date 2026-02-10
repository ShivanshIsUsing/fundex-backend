// src/routes/recommendRoutes.js
import express from "express";
import { analyzeFund } from "../controllers/recommendController.js";

const router = express.Router();

router.post("/analyze-fund", analyzeFund);

export default router;
