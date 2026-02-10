function sipFV(monthly, years, cagr) {
  const r = cagr / 12 / 100;
  const n = years * 12;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

module.exports = sipFV;
