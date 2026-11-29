/* Zero Ledger — router and quick log. Hash routes switch the visible view;
   the quick log appends an entry to the ledger and moves the totals. */

const marloweRouteNames = ["overview", "envelopes", "year", "log"];

function marloweCurrentRoute() {
  const hashText = window.location.hash || "#/overview";
  const routeName = hashText.replace("#/", "");
  const knownRoute = marloweRouteNames.indexOf(routeName) >= 0;
  const resolvedRoute = knownRoute ? routeName : "overview";
  return resolvedRoute;
}

function marloweShowRoute(routeName) {
  for (const oneRoute of marloweRouteNames) {
    const viewElement = document.getElementById("view-" + oneRoute);
    const viewVisible = oneRoute === routeName;
    viewElement.hidden = !viewVisible;
    const tabLink = document.querySelector('[data-route="' + oneRoute + '"]');
    tabLink.classList.toggle("active", viewVisible);
  }
}

function marloweFillCategories() {
  const categorySelect = document.getElementById("quickCategory");
  let optionHtml = "";
  for (const oneCategory of marloweSpendable) {
    optionHtml = optionHtml + '<option value="' + oneCategory + '">' + oneCategory + '</option>';
  }
  categorySelect.innerHTML = optionHtml;
}

function marloweApplyQuickLog() {
  const amountInput = document.getElementById("quickAmount");
  const categorySelect = document.getElementById("quickCategory");
  const noteInput = document.getElementById("quickNote");
  const echoLine = document.getElementById("quickEcho");
  const amountValue = parseFloat(amountInput.value);
  const amountValid = Number.isFinite(amountValue) && amountValue > 0;
  if (!amountValid) {
    echoLine.textContent = "Enter an amount above zero first.";
    return;
  }
  const categoryName = categorySelect.value;
  const noteText = noteInput.value.trim();
  const displayNote = noteText.length > 0 ? noteText : "Quick log entry";
  const ledgerEntry = { date: "Nov 28", category: categoryName, note: displayNote, amount: -amountValue };
  marloweLedger.unshift(ledgerEntry);
  const planGroups = [marlowePlan.needs, marlowePlan.wants];
  for (const oneGroup of planGroups) {
    for (const oneLine of oneGroup) {
      const matchedLine = oneLine.label === categoryName;
      if (matchedLine) {
        oneLine.spent = Math.round((oneLine.spent + amountValue) * 100) / 100;
      }
    }
  }
  marloweRenderSplitBars();
  marloweRenderCashflow();
  marloweRenderLedger();
  echoLine.textContent = "Logged " + marloweMoney(amountValue) + " to " + categoryName + " — totals updated.";
  amountInput.value = "";
  noteInput.value = "";
}

function marloweBoot() {
  try { marloweRenderAll();
    marloweFillCategories();
    marloweShowRoute(marloweCurrentRoute());
    window.addEventListener("hashchange", function marloweHashChanged() {
      marloweShowRoute(marloweCurrentRoute());
    });
    const quickForm = document.getElementById("quickForm");
    quickForm.addEventListener("submit", function marloweQuickSubmitted(submitEvent) {
      submitEvent.preventDefault();
      marloweApplyQuickLog();
    });
  } catch (bootFailure) {
    const stageElement = document.getElementById("stage");
    stageElement.insertAdjacentHTML("afterbegin", "<p>Zero Ledger could not start: " + bootFailure.message + "</p>");
  }
}

document.addEventListener("DOMContentLoaded", marloweBoot);
