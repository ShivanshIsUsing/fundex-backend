const fs = require("fs");
const path = require("path");

function storeNavHistory(navData) {
  const filePath = path.join(
    __dirname,
    "../../data/nav-history/nav.json"
  );

  let existing = [];

  if (fs.existsSync(filePath)) {
    existing = JSON.parse(fs.readFileSync(filePath));
  }

  const combined = [...existing, ...navData];

  fs.writeFileSync(filePath, JSON.stringify(combined, null, 2));
}

module.exports = { storeNavHistory };
