import { useState } from "react";

function TransactionList({ transactions }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Filter logic
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ? true : t.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="mt-10 bg-gray-800 p-6 rounded-2xl">
      <h2 className="text-xl font-semibold mb-4">Transactions</h2>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Search category..."
          className="p-2 rounded bg-gray-700 text-white w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-2 rounded bg-gray-700 text-white"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 border-b border-gray-600">
              <th className="py-2">Date</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id} className="border-b border-gray-700">
                <td className="py-2">{t.date}</td>
                <td>{t.category}</td>
                <td className={t.type === "income" ? "text-green-400" : "text-red-400"}>
                  {t.type}
                </td>
                <td>₹{t.amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <p className="text-gray-400 mt-4">No transactions found</p>
        )}
      </div>
    </div>
  );
}

export default TransactionList;