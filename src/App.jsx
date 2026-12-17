import { useState, useEffect } from "react";
import { Download } from "lucide-react";

import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("expenseTransactions");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  useEffect(() => {
    localStorage.setItem(
      "expenseTransactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const monthlyTransactions = transactions.filter(
    t => t.date.startsWith(selectedMonth)
  );

  const exportCSV = () => {
    const headers = ["Title", "Amount", "Type", "Category", "Date"];

    const rows = monthlyTransactions.map(t => [
      t.title,
      t.amount,
      t.type,
      t.category,
      t.date
    ]);

    const csv = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `expense-report-${selectedMonth}.csv`;

    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <Navbar />

      <main className="dashboard">

        <div className="dashboard-header">
          <div>
            <h1>Financial Overview</h1>
            <p>Track your income and expenses in one place.</p>
          </div>

          <div className="header-actions">
            <input
              type="month"
              value={selectedMonth}
              onChange={e => setSelectedMonth(e.target.value)}
            />

            <button className="export-btn" onClick={exportCSV}>
              <Download size={18} />
              Export CSV
            </button>
          </div>
        </div>

        <SummaryCards transactions={monthlyTransactions} />

        <div className="main-grid">
          <TransactionForm addTransaction={addTransaction} />

          <TransactionList
            transactions={monthlyTransactions}
            deleteTransaction={deleteTransaction}
          />
        </div>

        <h2 className="analytics-title">Financial Analytics</h2>

        <Charts
          transactions={transactions}
          selectedMonth={selectedMonth}
        />

      </main>
    </div>
  );
}

export default App;