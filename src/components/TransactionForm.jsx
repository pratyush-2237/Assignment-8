import { useState } from "react";
import { PlusCircle } from "lucide-react";

function TransactionForm({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState("expense");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0 || !date) {
      alert("Please enter valid transaction details");
      return;
    }

    addTransaction({
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: Number(amount),
      category,
      type,
      date
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setType("expense");
    setDate(new Date().toISOString().split("T")[0]);
  };

  return (
    <div className="panel">
      <h3><PlusCircle size={20} /> Add Transaction</h3>

      <form onSubmit={handleSubmit}>
        <label>Transaction Name</label>
        <input
          type="text"
          placeholder="Enter transaction name"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <label>Amount (₹)</label>
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <label>Transaction Type</label>
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <label>Category</label>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {type === "expense" ? (
            <>
              <option>Food</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Entertainment</option>
              <option>Bills</option>
              <option>Health</option>
              <option>Education</option>
              <option>Other</option>
            </>
          ) : (
            <>
              <option>Salary</option>
              <option>Business</option>
              <option>Investment</option>
              <option>Freelance</option>
              <option>Other</option>
            </>
          )}
        </select>

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />

        <button className="primary-btn" type="submit">
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;