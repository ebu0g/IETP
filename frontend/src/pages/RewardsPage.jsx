import { useEffect, useState } from "react";
import RewardCard from "../components/RewardCard";
import RedeemModal from "../components/RedeemModal";
import API from "../services/api"; // your axios instance

export default function RewardsPage() {
  const [rewards, setRewards] = useState([]);
  const [selectedReward, setSelectedReward] = useState(null);
  const [loading, setLoading] = useState(true); // loading state

  // Fetch rewards from backend
  useEffect(() => {
    const fetchRewards = async () => {
      try {
        const res = await API.get("/rewards"); // GET /api/rewards
        if (res.data.status === "success") {
          setRewards(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch rewards:", err);
      } finally {
        setLoading(false); // finished loading
      }
    };

    fetchRewards();
  }, []);

  // Open modal
  const handleRedeemClick = (reward) => setSelectedReward(reward);

  // Close modal
  const closeModal = () => setSelectedReward(null);

  // Redeem reward
  const confirmRedeem = async () => {
    if (!selectedReward) return;

    try {
      const res = await API.post("/rewards/redeem", { rewardId: selectedReward.id });
      alert(res.data.message || `You redeemed: ${selectedReward.name}`);
      setSelectedReward(null);
      // Optionally, refetch rewards or user points if needed
    } catch (err) {
      console.error("Failed to redeem reward:", err);
      alert(err.response?.data?.message || "Failed to redeem reward");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Rewards</h1>

      {/* Rewards list or loading message */}
      {loading ? (
        <p className="text-center text-gray-600 mt-6">Loading rewards...</p>
      ) : rewards.length > 0 ? (
        <div className="flex flex-wrap gap-6">
          {rewards.map((r) => (
            <RewardCard key={r.id} reward={r} onRedeem={handleRedeemClick} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 mt-6">No rewards available.</p>
      )}

      {/* Redeem Modal */}
      <RedeemModal
        reward={selectedReward}
        onConfirm={confirmRedeem}
        onClose={closeModal}
      />
    </div>
  );
}
