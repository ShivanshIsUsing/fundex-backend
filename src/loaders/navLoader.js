const axios = require("axios");
const { AMFI_NAV_URL } = require("../config/amfi");

async function loadNAV(masterFunds) {
  const response = await axios.get(AMFI_NAV_URL);
  const lines = response.data.split("\n");

  const navMap = new Map();

  lines.forEach(line => {
    const parts = line.split(";");
    if (parts.length >= 4) {
      navMap.set(parts[1]?.trim(), parseFloat(parts[2]));
    }
  });

  return masterFunds
    .filter(f => navMap.has(f.fundName))
    .map(f => ({
      ...f,
      nav: navMap.get(f.fundName)
    }));
}

module.exports = loadNAV;
