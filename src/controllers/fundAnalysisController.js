import fundsData from "../data/fundsData.js";
import { getGeminiReasoning } from "../services/geminiService.js";

export const analyzeFund = async (req, res) => {
  try {
    const { fundName } = req.body;

    if (!fundName) {
      return res.status(400).json({
        success: false,
        error: "fundName is required"
      });
    }

    const normalize = (text) =>
      text
        ?.toLowerCase()
        .replace("direct plan", "")
        .replace("regular plan", "")
        .replace(/[^a-z0-9 ]/g, "")
        .replace(/\s+/g, " ")
        .trim();

    const inputName = normalize(fundName);

    const fund = fundsData.find(f =>
      normalize(f.Funds).includes(inputName)
    );

    if (!fund) {
      return res.status(404).json({
        success: false,
        error: "Fund not found in database"
      });
    }

    // 🔥 GEMINI AI CALL
    const aiReasoning = await getGeminiReasoning(fund);

    return res.json({
      success: true,
      fundName: fund.Funds,
      category: fund.Category,
      analysis: {
        returns: {
          "1Y": fund["1 Yr Ret (%)"],
          "3Y": fund["3 Yr Ret (%)"],
          "5Y": fund["5 Yr Ret (%)"]
        },
        expenseRatio: fund["Expense Ratio (%)"],
        sharpeRatio: fund["Sharpe Ratio"],
        volatility: fund["Standard Deviation"],
        aum: fund["Net Assets (Cr)"]
      },
      aiReasoning
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};
