function matchNavWithFunds(funds, amfiNavs) {
  const fundNames = funds
    .map(f => f["Funds"])
    .filter(Boolean) // removes undefined / null
    .map(name => name.trim());

  return amfiNavs.filter(nav =>
    fundNames.some(name =>
      nav.schemeName &&
      nav.schemeName.includes(name)
    )
  );
}

module.exports = { matchNavWithFunds };
