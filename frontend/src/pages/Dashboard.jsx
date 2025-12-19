import PointsCard from "../components/PointsCard";
import RecentActivity from "../components/RecentActivity";
import RewardPreview from "../components/RewardPreview";

export default function Dashboard() {
  const points = 120;
  const activities = ["Recycled Bottle", "Redeemed Reward"];
  const reward = { name: "Free Coffee", pointsRequired: 50 };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>

      <div className="flex flex-wrap gap-6">
        <PointsCard points={points} />
        <RecentActivity activities={activities} />
        <RewardPreview reward={reward} />
      </div>
    </div>
  );
}
