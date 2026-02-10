const axios = require("axios");

const AMFI_URL = "https://www.amfiindia.com/spages/NAVAll.txt";

exports.getActiveAmfiSchemes = async () => {
  const response = await axios.get(AMFI_URL);
  const lines = response.data.split("\n");

  const schemeSet = new Set();

  lines.forEach(line => {
    const parts = line.split(";");
    if (parts.length > 4 && !isNaN(parts[0])) {
      schemeSet.add(parts[3].trim().toLowerCase());
    }
  });

  return schemeSet;
};
