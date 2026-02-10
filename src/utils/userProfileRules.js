function getRules(user) {
  const rules = {};

  // Risk tolerance
  if (user.riskTolerance === "aggressive") {
    rules.maxStdDev = 25;
    rules.minEquity = 70;
  } else if (user.riskTolerance === "moderate") {
    rules.maxStdDev = 18;
    rules.minEquity = 40;
  } else {
    rules.maxStdDev = 12;
    rules.minEquity = 0;
  }

  // Investment horizon
  if (user.investmentHorizon === "<3yrs") {
    rules.allowed = ["debt", "hybrid"];
  } else if (user.investmentHorizon === "3-5yrs") {
    rules.allowed = ["hybrid", "equity"];
  } else {
    rules.allowed = ["equity"];
  }

  return rules;
}

module.exports = { getRules };
