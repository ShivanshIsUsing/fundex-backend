function calculateScore(fund, preferences) {
  const {
    riskTolerance,
    investmentGoal,
    investmentHorizon,
    experienceLevel
  } = preferences;

  let score = 0;

  // ---------- SAFE PARSING ----------
  const num = (v) =>
    v === "--" || v === null || v === undefined || v === "" ? null : Number(v);

  const returns1Y = num(fund["1 Yr Ret (%)"]);
  const returns3Y = num(fund["3 Yr Ret (%)"]);
  const stdDev = num(fund["Standard Deviation"]);
  const beta = num(fund["Beta"]);
  const expense = num(fund["Expense Ratio (%)"]);

  const category = fund.Category || "";

  // ---------- BASE RETURN SCORE ----------
  if (investmentHorizon === "long" && returns3Y !== null) {
    score += returns3Y * 1.5;
  } else if (returns1Y !== null) {
    score += returns1Y;
  }

  // ---------- RISK TOLERANCE LOGIC ----------
  if (riskTolerance === "high") {
    // Reward volatility & beta
    if (stdDev !== null) score += stdDev * 1.2;
    if (beta !== null) score += beta * 8;
  }

  if (riskTolerance === "moderate") {
    if (stdDev !== null) score += Math.max(0, 18 - stdDev);
    if (beta !== null) score += Math.max(0, 1 - Math.abs(beta - 1)) * 6;
  }

  if (riskTolerance === "low") {
    if (stdDev !== null) score += Math.max(0, 15 - stdDev) * 1.5;
    if (beta !== null) score += Math.max(0, 1 - beta) * 8;
  }

  // ---------- CATEGORY MULTIPLIER (CRITICAL FIX) ----------
  const CATEGORY_MULTIPLIER = {
    "EQ-SC": 1.4,
    "EQ-MC": 1.25,
    "EQ-VAL": 1.1,
    "EQ-FLX": 0.9,
    "EQ-LC": 0.75,
    "EQ-PSU": 0.6,
    "EQ-THEMATIC": riskTolerance === "high" ? 1.1 : 0.6,
    "EQ-INTL": 0 // HARD BLOCK
  };

  score *= CATEGORY_MULTIPLIER[category] || 1;

  // ---------- WEALTH CREATION BOOST ----------
  if (
    investmentGoal === "wealth_creation" &&
    investmentHorizon === "long"
  ) {
    if (category === "EQ-SC") score += 15;
    if (category === "EQ-MC") score += 10;
  }

  // ---------- EXPERIENCE ADJUSTMENT ----------
  if (experienceLevel === "advanced") {
    if (stdDev !== null) score += stdDev * 0.5;
  }

  // ---------- EXPENSE PENALTY ----------
  if (expense !== null) {
    score -= expense * 4;
  }

  // ---------- FINAL SAFETY ----------
  if (isNaN(score)) score = 0;

  return Math.round(score);
}

module.exports = { calculateScore };
