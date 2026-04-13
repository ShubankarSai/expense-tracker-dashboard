const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const filter = document.getElementById('filter');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

form.addEventListener('submit', addTransaction);
filter.addEventListener('change', updateUI);

function addTransaction(e) {
  e.preventDefault();

  const text = document.getElementById("text").value;
  const amount = +document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;
  const incomeCategories = ["Salary", "Freelance", "Business"];
  const isIncome = incomeCategories.includes(category);

  const finalAmount = isIncome 
  ? Math.abs(amount)   // make positive
  : -Math.abs(amount); // make negative

  const transaction = {
    id: Date.now(),
    text,
    amount: finalAmount,
    category,
    date
  };

  transactions.push(transaction);
  updateUI();

  form.reset();
}

function updateUI() {
  list.innerHTML = "";

  const selected = filter.value;

  const filtered = selected === "All"
    ? transactions
    : transactions.filter(t => t.category === selected);

  filtered.forEach(t => {
    const li = document.createElement("li");
    li.classList.add(t.amount > 0 ? "plus" : "minus");

    li.innerHTML = `
      ${t.text} (${t.category})
      <span>₹${t.amount}</span>
      <button onclick="removeTransaction(${t.id})">x</button>
    `;

    list.appendChild(li);
  });

  updateBalance();
  saveData();
}

function updateBalance() {
  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((a, b) => a + b, 0);
  const income = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
  const expense = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0) * -1;

  balance.innerText = `₹${total}`;
  money_plus.innerText = `₹${income}`;
  money_minus.innerText = `₹${expense}`;

  updateChart();
}

function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateUI();
}

function saveData() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

/* MONTHLY ANALYTICS */
function getMonthlyData() {
  const monthly = {};

  transactions.forEach(t => {
    if (!t.date) return;
    const month = t.date.slice(0, 7);

    if (!monthly[month]) monthly[month] = 0;
    monthly[month] += t.amount;
  });

  return monthly;
}

/* CHART */
let chart;

function updateChart() {
  const data = getMonthlyData();
  const labels = Object.keys(data);
  const values = Object.values(data);

  const ctx = document.getElementById('chart');

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Monthly Balance',
        data: values
      }]
    }
  });
}

/* EXPORT Excel */
function exportExcel() {
  let csv = "Text,Amount,Category,Date\n";

  transactions.forEach(t => {
    csv += `${t.text},${t.amount},${t.category},${t.date}\n`;
  });

  const blob = new Blob([csv], { type: "application/vnd.ms-excel" });

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "transactions.xls"; // Excel file
  a.click();
}

/* INIT */
updateUI();