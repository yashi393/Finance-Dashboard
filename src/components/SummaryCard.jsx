import { FaWallet } from "react-icons/fa";

function SummaryCard({ title, amount }) {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:scale-105 transition duration-300 flex justify-between items-center">
      <div>
        <h2 className="text-gray-400 text-sm">{title}</h2>
        <p className="text-2xl font-semibold mt-2">{amount}</p>
      </div>
      <FaWallet className="text-2xl text-gray-400" />
    </div>
  );
}

export default SummaryCard;