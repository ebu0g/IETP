import { useState } from "react";
import RewardCard from "../components/RewardCard";
import RedeemModal from "../components/RedeemModal";

export default function RewardsPage() {
  const [selectedReward, setSelectedReward] = useState(null);

  const rewards = [
    { id: 1, name: "Free Coffee", pointsRequired: 50 },
    { id: 2, name: "Discount Voucher", pointsRequired: 100 },
  ];

  const handleRedeemClick = (reward) => setSelectedReward(reward);
  const closeModal = () => setSelectedReward(null);
  const confirmRedeem = () => {
    alert(`You redeemed: ${selectedReward.name}`);
    setSelectedReward(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Rewards</h1>

      {/* Rewards list */}
      <div className="flex flex-wrap gap-6">
        {rewards.map((r) => (
          <RewardCard key={r.id} reward={r} onRedeem={handleRedeemClick} />
        ))}
      </div>

      {/* Redeem Modal */}
      <RedeemModal
        reward={selectedReward}
        onConfirm={confirmRedeem}
        onClose={closeModal}
      />
    </div>
  );
}
