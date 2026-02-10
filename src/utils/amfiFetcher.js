const axios = require("axios");

async function fetchAmfiNav() {
  const url = "https://www.amfiindia.com/spages/NAVAll.txt";

  const response = await axios.get(url);
  return response.data; // raw text
}

module.exports = { fetchAmfiNav };
