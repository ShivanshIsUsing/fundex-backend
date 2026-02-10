function parseAmfiData(text) {
  const lines = text.split("\n");

  const data = [];

  for (const line of lines) {
    if (!line || line.startsWith("Scheme Code")) continue;

    const parts = line.split(";");

    if (parts.length < 5) continue;

    data.push({
      schemeCode: parts[0],
      isin: parts[1],
      schemeName: parts[2],
      nav: parseFloat(parts[3]),
      date: parts[4]
    });
  }

  return data;
}

module.exports = { parseAmfiData };
