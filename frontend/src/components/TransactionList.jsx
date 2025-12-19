export default function TransactionList() {
  const transactions = [
    {
      id: 1,
      date: "2025-01-10",
      type: "Recycle",
      description: "Plastic Bottle",
      points: +10,
    },
    {
      id: 2,
      date: "2025-01-12",
      type: "Redeem",
      description: "Free Coffee",
      points: -50,
    },
  ];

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
              <td className="py-2 px-4">{tx.date}</td>
              <td className="py-2 px-4">{tx.type}</td>
              <td className="py-2 px-4">{tx.description}</td>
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
