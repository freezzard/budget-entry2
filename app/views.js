/* Zero Ledger — view renderers. Each renderer reads the seed data through
   the model layer and writes plain HTML into its own panel. */

function marloweRenderSplitBars() {
  const planTotals = marlowePlanTotals();
  const incomeTotal = marloweIncomeTotal();
  const diningRow = marloweFindCategoryRow("Dining");
  const splitGroups = [
    { key: "needs", label: "Needs — 50%", planned: planTotals.needsPlanned, spent: planTotals.needsSpent, fill: "fill-needs" },
    { key: "wants", label: "Wants — 30%", planned: planTotals.wantsPlanned, spent: planTotals.wantsSpent, fill: "fill-wants" },
    { key: "savings", label: "Savings — 20%", planned: planTotals.savingsPlanned, spent: planTotals.savingsMoved, fill: "fill-savings" },
  ];
  let splitHtml = "";
  for (const oneGroup of splitGroups) {
    const spentPercent = marlowePercent(oneGroup.spent, oneGroup.planned);
    let groupNote = marloweWhole(oneGroup.spent) + " spent of " + marloweWhole(oneGroup.planned)
      + " · " + marloweWhole(oneGroup.planned - oneGroup.spent) + " left";
    const wantsGroup = oneGroup.key === "wants";
    const diningOver = diningRow !== null && diningRow.overAmount > 0;
    if (wantsGroup && diningOver) {
      groupNote = groupNote + ' · <span class="over-flag">Dining OVER BUDGET by '
        + marloweWhole(diningRow.overAmount) + ' — spent ' + marloweWhole(diningRow.spent)
        + ' of ' + marloweWhole(diningRow.planned) + '</span>';
    }
    splitHtml = splitHtml
      + '<div class="split-row"><div class="split-head"><span>' + oneGroup.label + '</span>'
      + '<span class="num">' + marloweWhole(oneGroup.planned) + ' · ' + marlowePercent(oneGroup.planned, incomeTotal) + '% of income</span></div>'
      + marloweMeterHtml(spentPercent, oneGroup.fill)
      + '<p class="split-note">' + groupNote + '</p></div>';
  }
  const splitTarget = document.getElementById("splitBars");
  splitTarget.innerHTML = splitHtml;
}

function marloweRenderCashflow() {
  const cashflowTarget = document.getElementById("cashflowBar");
  const cashflowHtml = '<div class="cashflow">' + marloweCashflowSvg() + '</div>';
  cashflowTarget.innerHTML = cashflowHtml;
}

function marloweRenderLedger() {
  let ledgerHtml = "";
  for (const oneEntry of marloweLedger) {
    const incomeEntry = oneEntry.amount > 0;
    const amountClass = incomeEntry ? "num in" : "num";
    const amountText = incomeEntry ? "+" + marloweMoney(oneEntry.amount) : "−" + marloweMoney(Math.abs(oneEntry.amount));
    ledgerHtml = ledgerHtml
      + "<tr><td>" + oneEntry.date + "</td><td>" + oneEntry.category + "</td><td>"
      + oneEntry.note + '</td><td class="' + amountClass + '">' + amountText + "</td></tr>";
  }
  const ledgerTarget = document.getElementById("ledgerRows");
  ledgerTarget.innerHTML = ledgerHtml;
}

function marloweRenderEnvelopes() {
  let envelopeHtml = "";
  for (const oneEnvelope of marloweEnvelopes) {
    const fundedPercent = marlowePercent(oneEnvelope.balance, oneEnvelope.target);
    envelopeHtml = envelopeHtml
      + '<article class="envelope"><h3>' + oneEnvelope.label + '</h3>'
      + '<p class="big">' + marloweWhole(oneEnvelope.balance) + ' <span class="of">of ' + marloweWhole(oneEnvelope.target) + ' · ' + fundedPercent + '%</span></p>'
      + marloweMeterHtml(fundedPercent, "fill-needs")
      + '<p>+' + marloweWhole(oneEnvelope.monthly) + ' a month · ' + oneEnvelope.note + '</p></article>';
  }
  const envelopeTarget = document.getElementById("envelopeGrid");
  envelopeTarget.innerHTML = envelopeHtml;
}

function marloweRenderGoals() {
  let goalHtml = "";
  for (const oneGoal of marloweGoals) {
    const fundedPercent = marlowePercent(oneGoal.balance, oneGoal.target);
    goalHtml = goalHtml
      + '<div class="goal-row"><div><h3>' + oneGoal.label + ' — ' + fundedPercent + '% funded</h3>'
      + '<p>' + oneGoal.finishLabel + '</p></div>'
      + '<p class="goal-amount">' + marloweWhole(oneGoal.balance) + ' of ' + marloweWhole(oneGoal.target) + '</p>'
      + '<p class="goal-date">+' + marloweWhole(oneGoal.monthly) + ' a month</p></div>';
  }
  const goalTarget = document.getElementById("goalList");
  goalTarget.innerHTML = goalHtml;
}

function marloweRenderYear() {
  const yearTarget = document.getElementById("yearChart");
  yearTarget.innerHTML = '<div class="cashflow">' + marloweYearSvg() + '</div>';
  let billHtml = "";
  for (const oneBill of marloweBills) {
    billHtml = billHtml
      + '<div class="bill"><span><span class="when">' + oneBill.when + ' · </span>' + oneBill.label + '</span>'
      + '<span class="num">' + marloweWhole(oneBill.amount) + '</span></div>';
  }
  const billTarget = document.getElementById("billCalendar");
  billTarget.innerHTML = billHtml;
}

function marloweRenderSubscriptions() {
  const subscriptionTotal = marloweSubscriptionTotal();
  let subscriptionHtml = "";
  for (const oneSub of marloweSubscriptions) {
    let flagHtml = "";
    const flaggedSub = oneSub.flagLabel.length > 0;
    if (flaggedSub) {
      flagHtml = ' <span class="sub-flag">' + oneSub.flagLabel + '</span>';
    }
    subscriptionHtml = subscriptionHtml
      + '<div class="sub-row"><span>' + oneSub.label + flagHtml + '</span>'
      + '<span class="num">' + marloweMoney(oneSub.amount) + '/mo</span></div>';
  }
  subscriptionHtml = subscriptionHtml
    + '<div class="sub-row"><span><strong>Total subscriptions</strong></span>'
    + '<span class="num">' + marloweMoney(subscriptionTotal) + '/mo · ' + marloweMoney(subscriptionTotal * 12) + '/yr</span></div>';
  const subscriptionTarget = document.getElementById("subscriptionList");
  subscriptionTarget.innerHTML = subscriptionHtml;
}

function marloweRenderAll() {
  marloweRenderSplitBars();
  marloweRenderCashflow();
  marloweRenderLedger();
  marloweRenderEnvelopes();
  marloweRenderGoals();
  marloweRenderYear();
  marloweRenderSubscriptions();
}
