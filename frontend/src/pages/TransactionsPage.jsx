import TransactionList from "../components/TransactionList";

export default function TransactionsPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Transactions</h1>
      <TransactionList />
    </div>
  );
}
