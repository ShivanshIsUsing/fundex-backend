// src/data/fundsData.js
import xlsx from "xlsx";
import path from "path";
import { fileURLToPath } from "url";

// Needed for ES modules (__dirname replacement)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Excel file path
const filePath = path.join(__dirname, "../../data/mutual_funds.xlsx");

// Read Excel
const workbook = xlsx.readFile(filePath);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const fundsData = xlsx.utils.sheet_to_json(sheet);

// EXPORT DEFAULT (VERY IMPORTANT)
export default fundsData;
