const categories = ["Food", "Shopping", "Transport", "Bills", "Entertainment"];

const transactions = Array.from({ length: 60 }, (_, i) => {
  const type = Math.random() > 0.3 ? "expense" : "income";
  const amount = Math.floor(Math.random() * 5000) + 500;

  return {
    id: i + 1,
    type,
    amount,
    category: type === "expense"
      ? categories[Math.floor(Math.random() * categories.length)]
      : "Salary",
    date: `2026-03-${String((i % 30) + 1).padStart(2, "0")}`,
  };
});

export default transactions;