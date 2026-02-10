function toNumber(val) {
  if (val === "--" || val === undefined || val === null) return 0;
  if (typeof val === "string") {
    return Number(val.replace(/,/g, "")) || 0;
  }
  return Number(val) || 0;
}

function calculateScore(fund) {
  let score = 0;

  // --- Long-term returns (highest weight) ---
  const ret3Y = toNumber(fund["3 Yr Ret (%)"]);
  const ret5Y = toNumber(fund["5 Yr Ret (%)"]);

  score += ret3Y * 0.4;
  score += ret5Y * 0.6;

  // --- Risk adjusted performance ---
  const sharpe = toNumber(fund["Sharpe Ratio"]);
  const sortino = toNumber(fund["Sortino Ratio"]);

  score += sharpe * 2;
  score += sortino * 1.5;

  // --- Volatility penalty ---
  const stdDev = toNumber(fund["Standard Deviation"]);
  score -= stdDev * 0.3;

  // --- Expense ratio penalty ---
  const expense = toNumber(fund["Expense Ratio (%)"]);
  score -= expense * 5;

  // --- Category penalty ---
  const category = String(fund["Category"] || "").toLowerCase();

  if (category.includes("thematic") || category.includes("sector")) {
    score -= 10;
  }

  // --- Floor ---
  return Math.round(Math.max(score, 0) * 100) / 100;
}

module.exports = { calculateScore };
