/* Zero Ledger — arithmetic layer. Every figure the pages show is computed
   here from the seed data, never typed twice, so nothing can drift. */

function marloweSumLines(lineList, fieldName) {
  let runningTotal = 0;
  for (const oneLine of lineList) {
    runningTotal = runningTotal + oneLine[fieldName];
  }
  return runningTotal;
}

function marloweIncomeTotal() {
  const incomeTotal = marloweSumLines(marloweIncome.lines, "amount");
  return incomeTotal;
}

function marlowePlanTotals() {
  const needsPlanned = marloweSumLines(marlowePlan.needs, "planned");
  const wantsPlanned = marloweSumLines(marlowePlan.wants, "planned");
  const savingsPlanned = marloweSumLines(marlowePlan.savings, "planned");
  const needsSpent = marloweSumLines(marlowePlan.needs, "spent");
  const wantsSpent = marloweSumLines(marlowePlan.wants, "spent");
  const savingsMoved = marloweSumLines(marlowePlan.savings, "spent");
  const planTotals = {
    needsPlanned: needsPlanned,
    wantsPlanned: wantsPlanned,
    savingsPlanned: savingsPlanned,
    assigned: needsPlanned + wantsPlanned + savingsPlanned,
    needsSpent: needsSpent,
    wantsSpent: wantsSpent,
    savingsMoved: savingsMoved,
    spentToDate: needsSpent + wantsSpent,
  };
  return planTotals;
}

function marloweCategoryRows() {
  const mergedRows = [];
  const groupNames = ["needs", "wants", "savings"];
  for (const groupName of groupNames) {
    for (const oneLine of marlowePlan[groupName]) {
      const rowRecord = {
        group: groupName,
        label: oneLine.label,
        planned: oneLine.planned,
        spent: oneLine.spent,
        remaining: oneLine.planned - oneLine.spent,
        overAmount: oneLine.spent - oneLine.planned,
      };
      mergedRows.push(rowRecord);
    }
  }
  return mergedRows;
}

function marloweFindCategoryRow(wantedLabel) {
  const categoryRows = marloweCategoryRows();
  let foundRow = null;
  for (const oneRow of categoryRows) {
    const labelMatches = oneRow.label === wantedLabel;
    if (labelMatches) {
      foundRow = oneRow;
    }
  }
  return foundRow;
}

function marloweYearTotals() {
  let yearTotal = 0;
  let peakSaved = 0;
  let peakMonth = "";
  for (const oneMonth of marloweYear) {
    yearTotal = yearTotal + oneMonth.saved;
    const newPeak = oneMonth.saved > peakSaved;
    if (newPeak) {
      peakSaved = oneMonth.saved;
      peakMonth = oneMonth.month;
    }
  }
  const yearSummary = {
    total: yearTotal,
    average: Math.round(yearTotal / marloweYear.length),
    peakSaved: peakSaved,
    peakMonth: peakMonth,
  };
  return yearSummary;
}

function marloweSubscriptionTotal() {
  const subscriptionTotal = marloweSumLines(marloweSubscriptions, "amount");
  return subscriptionTotal;
}

function marloweMoney(amountValue) {
  const rounded = Math.round(amountValue * 100) / 100;
  const moneyText = "$" + rounded.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return moneyText;
}

function marloweWhole(amountValue) {
  const wholeText = "$" + Math.round(amountValue).toLocaleString("en-US");
  return wholeText;
}

function marlowePercent(partValue, wholeValue) {
  const percentValue = Math.round((partValue / wholeValue) * 100);
  return percentValue;
}
