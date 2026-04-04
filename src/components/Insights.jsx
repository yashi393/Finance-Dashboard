function Insights({ transactions }) {
  // Highest spending category
  const categoryTotals = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

  const highestCategory = Object.keys(categoryTotals).reduce((a, b) =>
    categoryTotals[a] > categoryTotals[b] ? a : b
  );

  const totalExpense = Object.values(categoryTotals).reduce((a, b) => a + b, 0);

  return (
    <div className="bg-gray-800 p-6 rounded-2xl mt-10">
      <h2 className="text-xl font-semibold mb-4">Insights</h2>

      <p className="text-gray-300">
        💡 Highest spending category:{" "}
        <span className="text-white font-semibold">
          {highestCategory}
        </span>
      </p>
      <p className="text-gray-300 mt-2">
        📊 Total Expenses: <span className="text-white">₹{totalExpense}</span>
    </p>
    </div>
  );
}

export default Insights;