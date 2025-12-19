// PointsCard.jsx
export default function PointsCard({ points }) {
  return (
    <div className="flex-1 min-w-[200px] bg-white rounded-lg shadow-md p-6 text-center">
      <h2 className="text-xl font-semibold mb-2">Points</h2>
      <p className="text-3xl font-bold text-gray-800">{points}</p>
    </div>
  );
}
