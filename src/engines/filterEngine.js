function filterFunds(funds, user) {
  return funds.filter(f => {
    if (user.risk === "conservative" && f.volatility > 8) return false;
    if (user.risk === "moderate" && f.volatility > 12) return false;

    if (user.horizon >= 5 && f.cagr5y < 9) return false;

    if (user.goal !== "wealth_creation" && f.assetClass === "commodity")
      return false;

    return true;
  });
}

module.exports = filterFunds;
