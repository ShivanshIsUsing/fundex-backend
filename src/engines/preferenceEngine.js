/**
 * Determines whether a fund matches user preferences
 */

function matchesPreferences(fund, userProfile) {
  const category = (fund.Category || "").toUpperCase();

  const {
    riskTolerance = "moderate",
    investmentGoal = "",
    investmentHorizon = "",
    experienceLevel = ""
  } = userProfile;

  // ❌ Capital preservation should avoid aggressive equity
  if (
    riskTolerance === "low" &&
    ["EQ-SC", "EQ-MC", "EQ-THEMATIC", "EQ-PSU"].includes(category)
  ) {
    return false;
  }

  // ❌ Short horizon should avoid high volatility
  if (
    investmentHorizon === "short" &&
    ["EQ-SC", "EQ-THEMATIC", "EQ-PSU"].includes(category)
  ) {
    return false;
  }

  // ❌ Beginners should not get niche / complex funds
  if (
    experienceLevel === "beginner" &&
    ["EQ-THEMATIC", "EQ-PSU", "EQ-SA&T"].includes(category)
  ) {
    return false;
  }

  // ❌ Wealth creation prefers growth-oriented equity
  if (
    investmentGoal === "wealth_creation" &&
    ["EQ-DIV Y"].includes(category)
  ) {
    return false;
  }

  return true;
}

module.exports = {
  matchesPreferences
};
