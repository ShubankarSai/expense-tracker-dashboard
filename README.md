# Expense Tracker Dashboard

[Open the live dashboard](https://expense-tracker-dash.netlify.app/)

Track income and expenses in rupees, filter transactions by category and compare monthly balances in a Chart.js graph. The app runs entirely in the browser.

## Try it with sample data

1. Enter a freelance payment of ₹5,000 and select **Freelance**.
2. Add ₹750 under **Travel**. The balance should be ₹4,250. The category determines whether the amount is income or an expense.
3. Filter by Travel, then return to All and refresh. Both entries should remain in the same browser.
4. Use **Export Excel** to download the transaction history or delete the sample entries.

## How it works

- [index.html](index.html) defines the form, totals, transaction list and chart. [style.css](style.css) controls the layout.
- [script.js](script.js) treats Salary, Freelance and Business as income and the other categories as expenses. It stores signed amounts and groups transactions by month for the chart.
- Transactions use the browser's `localStorage`. Clearing site data removes them. They do not sync across devices.
- The export contains comma-separated text with an `.xls` filename. Spreadsheet applications may warn about the extension. Rename it to `.csv` to import as text.

## Run locally

```sh
git clone https://github.com/ShubankarSai/expense-tracker-dashboard.git
cd expense-tracker-dashboard
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local dashboard](http://127.0.0.1:8000/). Python 3 serves the static files and Chart.js loads from a CDN. No database or build step is required.

## Future improvements

- Export a native CSV file with a matching extension.
- Add optional accounts and database synchronization.

[Shubankar Sai K](https://github.com/ShubankarSai)
