import { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  LineChart, Line,
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid
} from "recharts";

// 🎨 Pastel Colors
const COLORS = ["#a5b4fc", "#f9a8d4", "#86efac", "#fde68a", "#67e8f9"];

// 🔥 20 Transactions
const initialData = [
  { id: 1, date: "2026-03-01", category: "Salary", type: "income", amount: 50000 },
  { id: 2, date: "2026-03-02", category: "Food", type: "expense", amount: 1200 },
  { id: 3, date: "2026-03-03", category: "Shopping", type: "expense", amount: 3000 },
  { id: 4, date: "2026-03-04", category: "Transport", type: "expense", amount: 800 },
  { id: 5, date: "2026-03-05", category: "Bills", type: "expense", amount: 2500 },
  { id: 6, date: "2026-03-06", category: "Freelance", type: "income", amount: 8000 },
  { id: 7, date: "2026-03-07", category: "Food", type: "expense", amount: 900 },
  { id: 8, date: "2026-03-08", category: "Shopping", type: "expense", amount: 4500 },
  { id: 9, date: "2026-03-09", category: "Investment", type: "income", amount: 12000 },
  { id: 10, date: "2026-03-10", category: "Bills", type: "expense", amount: 1800 },
  { id: 11, date: "2026-03-11", category: "Transport", type: "expense", amount: 700 },
  { id: 12, date: "2026-03-12", category: "Food", type: "expense", amount: 1100 },
  { id: 13, date: "2026-03-13", category: "Shopping", type: "expense", amount: 3200 },
  { id: 14, date: "2026-03-14", category: "Salary", type: "income", amount: 40000 },
  { id: 15, date: "2026-03-15", category: "Bills", type: "expense", amount: 2600 },
  { id: 16, date: "2026-03-16", category: "Food", type: "expense", amount: 950 },
  { id: 17, date: "2026-03-17", category: "Investment", type: "income", amount: 10000 },
  { id: 18, date: "2026-03-18", category: "Transport", type: "expense", amount: 600 },
  { id: 19, date: "2026-03-19", category: "Shopping", type: "expense", amount: 2800 },
  { id: 20, date: "2026-03-20", category: "Bills", type: "expense", amount: 2100 },
];

export default function App() {
  const [transactions, setTransactions] = useState(initialData);
  const [role, setRole] = useState("user");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({ date: "", category: "", type: "expense", amount: "" });

  const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance = income - expenses;

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const addTransaction = () => {
    if (role !== "admin") return;
    const newTxn = { ...form, id: Date.now(), amount: Number(form.amount) };
    setTransactions([newTxn, ...transactions]);
    setForm({ date: "", category: "", type: "expense", amount: "" });
  };

  const deleteTransaction = (id) => {
    if (role !== "admin") return;
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const categoryData = Object.values(
    transactions.filter(t => t.type === "expense")
      .reduce((acc, curr) => {
        acc[curr.category] = acc[curr.category] || { name: curr.category, value: 0 };
        acc[curr.category].value += curr.amount;
        return acc;
      }, {})
  );

  const trendData = transactions.map(t => ({
    date: t.date,
    amount: t.type === "income" ? t.amount : -t.amount,
  }));

  const highest = categoryData.reduce((a, b) => a.value > b.value ? a : b, { name: "-", value: 0 });

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">

      {/* SIDEBAR */}
      <div className="w-64 p-6 border-r border-gray-800">
        <h2 className="text-2xl font-bold mb-6">💸 FinDash</h2>
        <p className="text-sm text-gray-400">Role Based Finance Dashboard</p>
      </div>

      <div className="flex-1 p-6 space-y-6">

        {/* TOPBAR */}
        <div className="flex justify-between items-center">
          <input
            placeholder="Search by category..."
            className="bg-white/10 backdrop-blur px-4 py-2 rounded-lg w-1/3"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="bg-white/10 px-3 py-2 rounded-lg"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6">
          {[{ title: "Balance", value: balance }, { title: "Income", value: income }, { title: "Expenses", value: expenses }].map(card => (
            <div key={card.title} className="p-6 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 backdrop-blur border border-white/10">
              <p className="text-gray-300">{card.title}</p>
              <h2 className="text-3xl font-bold mt-2">₹{card.value}</h2>
            </div>
          ))}
        </div>

        {/* CHARTS */}
        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white/5 p-4 rounded-xl">
            <h2 className="mb-2">Spending Breakdown</h2>
            <PieChart width={350} height={300}>
              <Pie data={categoryData} dataKey="value" label>
                {categoryData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>

          <div className="bg-white/5 p-4 rounded-xl">
            <h2 className="mb-2">Trend</h2>
            <LineChart width={500} height={300} data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" stroke="#a5b4fc" strokeWidth={3} dot />
            </LineChart>
          </div>

          <div className="bg-white/5 p-4 rounded-xl">
            <h2 className="mb-2">Expenses by Category</h2>
            <BarChart width={500} height={300} data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value">
                {categoryData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </div>

          <div className="bg-white/5 p-4 rounded-xl space-y-2">
            <h2>Insights</h2>
            <p>💰 Balance: ₹{balance}</p>
            <p>📉 Expenses: ₹{expenses}</p>
            <p>📈 Income: ₹{income}</p>
            <p>🔥 Highest Spending: {highest.name}</p>
          </div>

        </div>

        {/* ADD FORM */}
        {role === "admin" && (
          <div className="bg-white/5 p-4 rounded-xl">
            <h2>Add Transaction</h2>
            <div className="grid md:grid-cols-4 gap-3 mt-2">
              <input type="date" onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-gray-800 p-2 rounded" />
              <input placeholder="Category" onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-gray-800 p-2 rounded" />
              <select onChange={(e) => setForm({ ...form, type: e.target.value })} className="bg-gray-800 p-2 rounded">
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
              <input type="number" placeholder="Amount" onChange={(e) => setForm({ ...form, amount: e.target.value })} className="bg-gray-800 p-2 rounded" />
            </div>
            <button onClick={addTransaction} className="mt-3 bg-indigo-500 px-4 py-2 rounded">Add</button>
          </div>
        )}

        {/* TABLE */}
        <div className="bg-white/5 p-4 rounded-xl">
          <h2>Transactions</h2>
          <table className="w-full mt-2">
            <thead>
              <tr className="text-gray-400">
                <th>Date</th><th>Category</th><th>Type</th><th>Amount</th>
                {role === "admin" && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} className="border-t border-gray-700">
                  <td>{t.date}</td>
                  <td>{t.category}</td>
                  <td className={t.type === "income" ? "text-green-400" : "text-red-400"}>{t.type}</td>
                  <td>₹{t.amount}</td>
                  {role === "admin" && (
                    <td><button onClick={() => deleteTransaction(t.id)} className="bg-red-500 px-2 py-1 rounded">Delete</button></td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
