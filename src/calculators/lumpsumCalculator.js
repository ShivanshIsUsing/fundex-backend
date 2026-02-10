function lumpSumFV(amount, years, cagr) {
  return amount * Math.pow(1 + cagr / 100, years);
}

module.exports = lumpSumFV;
