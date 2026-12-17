import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

function SummaryCards({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = income - expense;

  const cards = [
    {
      title: "Total Balance",
      amount: balance,
      icon: Wallet,
      color: "purple"
    },
    {
      title: "Total Income",
      amount: income,
      icon: TrendingUp,
      color: "green"
    },
    {
      title: "Total Expense",
      amount: expense,
      icon: TrendingDown,
      color: "red"
    }
  ];

  return (
    <div className="summary-grid">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div className="summary-card" key={index}>
            <div className={`summary-icon ${card.color}`}>
              <Icon size={25} />
            </div>

            <p>{card.title}</p>

            <h2>₹{card.amount.toLocaleString("en-IN")}</h2>
          </div>
        );
      })}
    </div>
  );
}

export default SummaryCards;