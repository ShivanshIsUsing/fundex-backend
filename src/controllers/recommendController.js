// src/controllers/recommendController.js

export const analyzeFund = (req, res) => {
  const { fundName, category, returns, risk, expenseRatio } = req.body;

  const analysis = [];

  // ---------- Risk vs Category ----------
  const riskCategoryMap = {
    "Large Cap": ["Low", "Moderate"],
    "Mid Cap": ["Moderate", "High"],
    "Small Cap": ["High"],
  };

  if (
    riskCategoryMap[category] &&
    !riskCategoryMap[category].includes(risk)
  ) {
    analysis.push(
      `Risk level (${risk}) is not ideal for ${category} funds.`
    );
  } else {
    analysis.push(`Risk level is appropriate for the fund category.`);
  }

  // ---------- Expense Ratio Check ----------
  const expense = parseFloat(expenseRatio.replace("%", ""));

  if (expense > 1) {
    analysis.push("Expense ratio is high and may reduce long-term returns.");
  } else {
    analysis.push("Expense ratio is within a healthy range.");
  }

  // ---------- Return Consistency ----------
  const r1 = parseFloat(returns["1Y"]);
  const r3 = parseFloat(returns["3Y"]);
  const r5 = parseFloat(returns["5Y"]);

  if (r1 < r3 && r3 < r5) {
    analysis.push("Returns show strong long-term consistency.");
  } else {
    analysis.push("Returns are inconsistent across time periods.");
  }

  return res.json({
    success: true,
    message: "Fund analyzed successfully",
    data: {
      fundName,
      category,
      risk,
      expenseRatio,
      returns,
      analysis,
    },
  });
};
