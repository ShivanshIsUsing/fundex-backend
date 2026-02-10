function classifyFund(fund) {
  if (fund["Market Cap"]) return "equity";
  if (fund["Avg. Credit Quality"] && fund["Market Cap"]) return "hybrid";
  if (fund["Avg. Credit Quality"]) return "debt";
  return "commodity";
}

module.exports = { classifyFund };
