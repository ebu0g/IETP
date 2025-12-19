// RewardPreview.jsx
export default function RewardPreview({ reward }) {
  if (!reward) return null;
  return (
    <div className="flex-1 min-w-[200px] bg-white rounded-lg shadow-md p-6 text-center">
      <h3 className="text-xl font-semibold mb-2">{reward.name}</h3>
      <p className="text-gray-700">{reward.pointsRequired} points</p>
    </div>
  );
}