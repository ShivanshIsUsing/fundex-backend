function scoreFund(fund) {
  let score = 0;

  // Long-term returns matter more
  score += (fund["3 Yr Ret (%)"] || 0) * 0.35;
  score += (fund["5 Yr Ret (%)"] || 0) * 0.45;
  score += (fund["10 Yr Ret (%)"] || 0) * 0.20;

  // Penalize volatility
  score -= (fund["Standard Deviation"] || 0) * 0.5;

  // Reward risk-adjusted returns
  score += (fund["Sharpe Ratio"] || 0) * 5;
  score += (fund["Sortino Ratio"] || 0) * 3;

  // Penalize high expense ratio
  score -= (fund["Expense Ratio (%)"] || 0) * 2;

  return score;
}

module.exports = { scoreFund };
