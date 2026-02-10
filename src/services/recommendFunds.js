const funds = require("../data/fundsData");

/**
 * Main recommendation engine
 */
function recommendFunds(preferences) {
  const {
    riskTolerance = "moderate",
    investmentGoal = "growth",
    investmentHorizon = "medium",
    experienceLevel = "beginner",
  } = preferences || {};

  // ---------- FILTER: ONLY INDIAN EQUITY FUNDS ----------
  let filteredFunds = funds.filter((fund) => {
    if (!fund.Category) return false;
    return !fund.Category.includes("INTL"); // remove international
  });

  // ---------- SCORE FUNDS ----------
  const scoredFunds = filteredFunds.map((fund) => {
    const score = calculateScore(fund, {
      riskTolerance,
      investmentGoal,
      investmentHorizon,
      experienceLevel,
    });

    return { ...fund, score };
  });

  // ---------- SORT ----------
  scoredFunds.sort((a, b) => b.score - a.score);

  // ---------- LIMIT DOMINANCE ----------
  const capped = applyCategoryCaps(scoredFunds, riskTolerance);

  return {
    success: true,
    count: capped.length,
    recommendations: capped.slice(0, 10),
  };
}

/**
 * Core scoring logic
 */
function calculateScore(fund, prefs) {
  let score = 0;

  const category = fund.Category || "";
  const stdDev = parseNumber(fund["Standard Deviation"]);
  const sharpe = parseNumber(fund["Sharpe Ratio"]);
  const ret3Y = parseNumber(fund["3 Yr Ret (%)"]);
  const ret5Y = parseNumber(fund["5 Yr Ret (%)"]);

  // ---------- RETURNS ----------
  if (ret3Y) score += ret3Y * 0.8;
  if (ret5Y) score += ret5Y * 1.2;

  // ---------- RISK PREFERENCE ----------
  if (prefs.riskTolerance === "high") {
    if (stdDev) score += stdDev * 2;
  }

  if (prefs.riskTolerance === "low") {
    if (stdDev) score -= stdDev * 2;
  }

  // ---------- GOAL ALIGNMENT ----------
  if (prefs.investmentGoal === "wealth_creation") {
    if (category === "EQ-SC") score += 30;
    if (category === "EQ-MC") score += 20;
  }

  if (prefs.investmentGoal === "capital_preservation") {
    if (category === "EQ-LC") score += 25;
    if (category === "EQ-FLX") score += 15;
    if (category === "EQ-SC") score -= 30;
  }

  // ---------- EXPERIENCE ----------
  if (prefs.experienceLevel === "beginner") {
    if (category === "EQ-SC") score -= 25;
    if (category === "EQ-MC") score -= 15;
  }

  if (prefs.experienceLevel === "advanced") {
    if (category === "EQ-SC") score += 20;
    if (category === "EQ-MC") score += 15;
  }

  // ---------- SHARPE BONUS ----------
  if (sharpe) score += sharpe * 10;

  // ---------- FINAL CATEGORY MULTIPLIER ----------
  if (prefs.riskTolerance === "high") {
    if (category === "EQ-SC") score *= 1.6;
    if (category === "EQ-MC") score *= 1.4;
    if (category === "EQ-FLX") score *= 0.85;
    if (category === "EQ-LC") score *= 0.7;
  }

  if (prefs.riskTolerance === "low") {
    if (category === "EQ-LC") score *= 1.4;
    if (category === "EQ-FLX") score *= 1.2;
    if (category === "EQ-SC") score *= 0.5;
  }

  return Math.round(score);
}

/**
 * Prevents PSU / Thematic / Flexi domination
 */
function applyCategoryCaps(funds, riskTolerance) {
  const caps =
    riskTolerance === "high"
      ? { "EQ-SC": 4, "EQ-MC": 3, "EQ-FLX": 2, "EQ-LC": 2 }
      : { "EQ-LC": 4, "EQ-FLX": 3, "EQ-SC": 1 };

  const counts = {};
  const result = [];

  for (const fund of funds) {
    const cat = fund.Category;
    counts[cat] = counts[cat] || 0;

    if (!caps[cat] || counts[cat] < caps[cat]) {
      counts[cat]++;
      result.push(fund);
    }

    if (result.length === 10) break;
  }

  return result;
}

/**
 * Utility: safe number parsing
 */
function parseNumber(val) {
  if (val === undefined || val === null || val === "--") return null;
  const num = parseFloat(String(val).replace(/,/g, ""));
  return isNaN(num) ? null : num;
}

module.exports = recommendFunds;
