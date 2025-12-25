import React, { useEffect, useState } from "react";
import API from "../services/api";
import PointsCard from "../components/PointsCard";
import RecentActivity from "../components/RecentActivity";
import RewardPreview from "../components/RewardPreview";

export default function Dashboard() {

  const [points, setPoints] = useState(0);
  const [activities, setActivities] = useState([]);
  const [reward, setReward] = useState(null);

// Dashboard.js
useEffect(() => {
  const fetchPoints = async () => {
    try {
      const res = await API.get("/points"); // instead of fetch
      if (res.data.status === "success") {
        setPoints(res.data.data.currentPoints);
        setActivities(
          res.data.data.history.map((tx) =>
            tx.reward ? `Redeemed ${tx.reward.title}` : "Earned Points"
          )
        );
        if (res.data.data.history[0]?.reward) {
          setReward({
            name: res.data.data.history[0].reward.title,
            pointsRequired: 50,
          });
        }
      }
    } catch (err) {
      console.error("Failed to fetch points:", err);
    }
  };
  fetchPoints();
}, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>

      <div className="flex flex-wrap gap-6">
        <PointsCard points={points} />
        <RecentActivity activities={activities} />
        {reward && <RewardPreview reward={reward} />}
      </div>
    </div>
  );
}
