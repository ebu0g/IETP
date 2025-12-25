import { useEffect, useState } from "react";
import API from "../services/api"; // your Axios instance

export default function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await API.get("/transactions"); // call backend
        setTransactions(res.data.data || []); // adjust according to your backend response
      } catch (err) {
        console.error("Failed to fetch transactions:", err);
        setError("Failed to load transactions");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  if (loading) return <p className="text-center">Loading transactions...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;
  if (!transactions.length) return <p className="text-center">No transactions yet.</p>;

  return (
    <div className="bg-white rounded-lg shadow p-4 overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-3 px-4 text-center">Date</th>
            <th className="py-3 px-4 text-center">Type</th>
            <th className="py-3 px-4 text-center">Description</th>
            <th className="py-3 px-4 text-center">Points</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id} className="text-center even:bg-gray-50">
              <td className="py-2 px-4">{new Date(tx.createdAt).toLocaleDateString()}</td>
              <td className="py-2 px-4">{tx.type}</td>
              <td className="py-2 px-4">{tx.description || tx.reward?.title || "-"}</td>
              <td
                className={`py-2 px-4 font-bold ${
                  tx.points > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {tx.points > 0 ? `+${tx.points}` : tx.points}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
