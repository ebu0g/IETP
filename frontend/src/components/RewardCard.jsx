export default function RewardCard({ reward, onRedeem }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-52 text-center">
      <h3 className="text-xl font-semibold mb-2 text-gray-800">{reward.name}</h3>
      <p className="text-gray-700 mb-4">{reward.pointsRequired} points</p>

      <button
        onClick={() => onRedeem(reward)}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
      >
        Redeem
      </button>
    </div>
  );
}
