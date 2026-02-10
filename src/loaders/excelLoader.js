const XLSX = require("xlsx");
const path = require("path");

function loadFunds() {
  const workbook = XLSX.readFile(path.join(__dirname, "../../data/funds.xlsx"));

  const equity = XLSX.utils.sheet_to_json(workbook.Sheets["Equity"]);
  const debt = XLSX.utils.sheet_to_json(workbook.Sheets["Debt"]);
  const hybrid = XLSX.utils.sheet_to_json(workbook.Sheets["Hybrid"]);
  const commodity = XLSX.utils.sheet_to_json(workbook.Sheets["Commodity"]);

  const normalize = (rows, assetClass) =>
    rows.map(r => ({
      fundName: r["Funds"],
      assetClass,
      category: r["Category"],
      cagr5y: r["5 Yr Ret (%)"] || 0,
      cagr10y: r["10 Yr Ret (%)"] || 0,
      volatility: r["Standard Deviation"] || 0,
      sharpe: r["Sharpe Ratio"] || 0,
      expense: r["Expense Ratio (%)"] || 0,
      fundManagerYears: parseInt(r["Fund Manager (Tenure)"]) || 0
    }));

  return [
    ...normalize(equity, "equity"),
    ...normalize(debt, "debt"),
    ...normalize(hybrid, "hybrid"),
    ...normalize(commodity, "commodity")
  ];
}

module.exports = loadFunds;
