import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line
} from "recharts";

function Charts({ transactions, selectedMonth }) {
  const expenses = transactions.filter(
    t => t.type === "expense" &&
    t.date.startsWith(selectedMonth)
  );

  const monthlyTransactions = transactions.filter(
    t => t.date.startsWith(selectedMonth)
  );

  const categoryData = Object.values(
    expenses.reduce((acc, t) => {
      acc[t.category] = acc[t.category] || {
        name: t.category,
        value: 0
      };

      acc[t.category].value += t.amount;

      return acc;
    }, {})
  );

  const income = monthlyTransactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = monthlyTransactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const barData = [
    { name: "Income", amount: income },
    { name: "Expense", amount: expense }
  ];

  const dailyData = Object.values(
    expenses.reduce((acc, t) => {
      acc[t.date] = acc[t.date] || {
        date: t.date.slice(5),
        amount: 0
      };

      acc[t.date].amount += t.amount;

      return acc;
    }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));

  const COLORS = [
    "#6C63FF",
    "#FF6384",
    "#36A2EB",
    "#FFCE56",
    "#4BC0C0",
    "#9966FF",
    "#FF9F40",
    "#7BC67B"
  ];

  return (
    <div className="charts-grid">

      <div className="panel chart-card">
        <h3>Expenses by Category</h3>

        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip formatter={value => `₹${value}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="empty">No expense data available</p>
        )}
      </div>

      <div className="panel chart-card">
        <h3>Income vs Expense</h3>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={value => `₹${value}`} />

            <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
              <Cell fill="#16A34A" />
              <Cell fill="#EF4444" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="panel chart-card full-chart">
        <h3>Daily Expense Trend</h3>

        {dailyData.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={value => `₹${value}`} />

              <Line
                type="monotone"
                dataKey="amount"
                stroke="#6C63FF"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="empty">No daily expense data available</p>
        )}
      </div>

    </div>
  );
}

export default Charts;