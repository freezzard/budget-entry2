/* Zero Ledger — SVG charts, built as strings from the same seed data.
   No chart library, no network: the page draws its own bars. Text inside
   the SVGs inherits its font from the page stylesheet. */

function marloweCashflowSvg() {
  const planTotals = marlowePlanTotals();
  const incomeTotal = marloweIncomeTotal();
  const barWidth = 960;
  const needsWidth = Math.round((planTotals.needsPlanned / incomeTotal) * barWidth);
  const wantsWidth = Math.round((planTotals.wantsPlanned / incomeTotal) * barWidth);
  const savingsWidth = barWidth - needsWidth - wantsWidth;
  const cashflowSvg = '<svg viewBox="0 0 960 64" aria-label="Cashflow: needs 3200, wants 1920, savings 1280">'
    + '<rect x="0" y="0" width="' + needsWidth + '" height="40" fill="#1e7a4c" rx="6"/>'
    + '<rect x="' + needsWidth + '" y="0" width="' + wantsWidth + '" height="40" fill="#9a6b0f" rx="6"/>'
    + '<rect x="' + (needsWidth + wantsWidth) + '" y="0" width="' + savingsWidth + '" height="40" fill="#2b5f8a" rx="6"/>'
    + '<text x="10" y="58" fill="#221a10">Needs $3,200 · 50%</text>'
    + '<text x="490" y="58" fill="#221a10">Wants $1,920 · 30%</text>'
    + '<text x="800" y="58" fill="#221a10">Savings $1,280 · 20%</text>'
    + '</svg>';
  return cashflowSvg;
}

function marloweYearSvg() {
  const yearSummary = marloweYearTotals();
  const chartWidth = 960;
  const chartHeight = 300;
  const baseY = 250;
  const slotWidth = chartWidth / marloweYear.length;
  const barWidth = 46;
  const peakScale = yearSummary.peakSaved;
  let barShapes = "";
  let monthLabels = "";
  let runningTotal = 0;
  for (let monthIndex = 0; monthIndex < marloweYear.length; monthIndex = monthIndex + 1) {
    const oneMonth = marloweYear[monthIndex];
    runningTotal = runningTotal + oneMonth.saved;
    const barHeight = Math.round((oneMonth.saved / peakScale) * 190);
    const barX = Math.round(monthIndex * slotWidth + (slotWidth - barWidth) / 2);
    const barY = baseY - barHeight;
    const plannedMonth = monthIndex >= 10;
    const barFill = plannedMonth ? "#7ba7c4" : "#1e7a4c";
    barShapes = barShapes
      + '<rect x="' + barX + '" y="' + barY + '" width="' + barWidth + '" height="' + barHeight + '" fill="' + barFill + '" rx="4"/>'
      + '<text x="' + (barX + barWidth / 2) + '" y="' + (barY - 8) + '" text-anchor="middle" fill="#221a10">$' + oneMonth.saved.toLocaleString("en-US") + '</text>';
    monthLabels = monthLabels
      + '<text x="' + (barX + barWidth / 2) + '" y="272" text-anchor="middle" fill="#5c5041">' + oneMonth.month + '</text>';
  }
  const yearSvg = '<svg viewBox="0 0 960 300" aria-label="Monthly savings chart for 2026, total 14160 dollars">'
    + '<line x1="0" y1="250" x2="960" y2="250" stroke="#d8c9a8" stroke-width="2"/>'
    + barShapes + monthLabels
    + '<text x="0" y="295" fill="#5c5041">Dark green: recorded · Pale blue: Nov–Dec planned · Peak month ' + yearSummary.peakMonth + ' at $' + yearSummary.peakSaved.toLocaleString("en-US") + '</text>'
    + '</svg>';
  return yearSvg;
}

function marloweMeterHtml(percentValue, fillClass) {
  const meterHtml = '<div class="meter"><i class="' + fillClass + '" style="width:' + percentValue + '%"></i></div>';
  return meterHtml;
}
