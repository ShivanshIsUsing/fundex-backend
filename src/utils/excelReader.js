const xlsx = require("xlsx");
const path = require("path");

function readFundsData() {
  const filePath = path.join(__dirname, "../../data/cifraa.xlsx");

  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  return xlsx.utils.sheet_to_json(sheet);
}

module.exports = { readFundsData };
