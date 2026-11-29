/* Zero Ledger — seed data for the Marlowe household, November 2026.
   One source of truth: every page reads these same figures, so the plan,
   the ledger, the goals and the year chart can never disagree. */

const marloweIncome = {
  monthLabel: "November 2026",
  householdLabel: "The Marlowe Household",
  lines: [
    { label: "Salaries", amount: 5200 },
    { label: "Freelance", amount: 900 },
    { label: "Interest", amount: 300 },
  ],
};

const marlowePlan = {
  needs: [
    { label: "Housing", planned: 1450, spent: 1450 },
    { label: "Groceries", planned: 620, spent: 412 },
    { label: "Utilities", planned: 210, spent: 168 },
    { label: "Transport", planned: 380, spent: 244 },
    { label: "Insurance", planned: 290, spent: 290 },
    { label: "Health", planned: 250, spent: 96 },
  ],
  wants: [
    { label: "Dining", planned: 420, spent: 486 },
    { label: "Streaming", planned: 85, spent: 85 },
    { label: "Travel fund", planned: 520, spent: 0 },
    { label: "Hobbies", planned: 310, spent: 142 },
    { label: "Clothing", planned: 180, spent: 64 },
    { label: "Gifts", planned: 405, spent: 0 },
  ],
  savings: [
    { label: "Emergency fund", planned: 480, spent: 480 },
    { label: "House deposit", planned: 500, spent: 500 },
    { label: "Vacation", planned: 300, spent: 300 },
  ],
};

const marloweLedger = [
  { date: "Nov 28", category: "Groceries", note: "Greenmart weekly shop", amount: -86.40 },
  { date: "Nov 27", category: "Utilities", note: "City Power — electricity", amount: -142.10 },
  { date: "Nov 26", category: "Income", note: "Paycheck — Marlowe Studio", amount: 2600.00 },
  { date: "Nov 25", category: "Dining", note: "Taco truck, family dinner", amount: -48.90 },
  { date: "Nov 24", category: "Transport", note: "Metro pass, December", amount: -95.00 },
];

const marloweEnvelopes = [
  { label: "Car care", balance: 640, target: 800, monthly: 80, note: "Service due in February." },
  { label: "Home repair", balance: 920, target: 1200, monthly: 100, note: "Roof patch, spring job." },
  { label: "Annual insurance", balance: 1150, target: 1500, monthly: 125, note: "Renews each March." },
  { label: "Gifts", balance: 405, target: 600, monthly: 50, note: "Birthdays and holidays." },
  { label: "Tech", balance: 310, target: 500, monthly: 40, note: "Laptop battery in June." },
  { label: "Travel", balance: 520, target: 900, monthly: 110, note: "Road trip, funded by July." },
];

const marloweGoals = [
  { label: "Emergency fund", balance: 8640, target: 9600, monthly: 480, finishLabel: "Done Jan 2027 · 2 months left" },
  { label: "House deposit", balance: 14200, target: 20000, monthly: 500, finishLabel: "Done Nov 2027 · 12 months left" },
  { label: "Vacation", balance: 1850, target: 2400, monthly: 300, finishLabel: "Done Jan 2027 · 2 months left" },
];

const marloweYear = [
  { month: "Jan", saved: 980 }, { month: "Feb", saved: 1040 },
  { month: "Mar", saved: 1120 }, { month: "Apr", saved: 990 },
  { month: "May", saved: 1210 }, { month: "Jun", saved: 1180 },
  { month: "Jul", saved: 1260 }, { month: "Aug", saved: 1190 },
  { month: "Sep", saved: 1340 }, { month: "Oct", saved: 1290 },
  { month: "Nov", saved: 1280 }, { month: "Dec", saved: 1280 },
];

const marloweBills = [
  { when: "Dec 1", label: "Rent — Marlowe apartment", amount: 1450 },
  { when: "Dec 3", label: "Internet — fibre 500", amount: 79 },
  { when: "Dec 5", label: "Electricity — City Power", amount: 142 },
  { when: "Dec 8", label: "Car insurance — quarterly", amount: 145 },
  { when: "Dec 12", label: "Water — city utility", amount: 68 },
  { when: "Dec 15", label: "Phones — two lines", amount: 64 },
];

const marloweSubscriptions = [
  { label: "Netflix — standard plan", amount: 15.49, flagLabel: "" },
  { label: "Spotify — family plan", amount: 11.99, flagLabel: "" },
  { label: "iCloud — 200 GB", amount: 9.99, flagLabel: "" },
  { label: "Gym — Riverside Fitness", amount: 29.00, flagLabel: "Unused 21 days — cancelling saves $348 a year" },
  { label: "News — Sunday paper", amount: 12.00, flagLabel: "" },
];

const marloweSpendable = ["Groceries", "Utilities", "Transport", "Health", "Dining", "Hobbies", "Clothing"];
