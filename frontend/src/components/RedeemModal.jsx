import React from "react";

export default function RedeemModal({ reward, onConfirm, onClose }) {
  if (!reward) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-80 text-center shadow-lg">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">Confirm Redemption</h2>
        <p className="mb-6 text-gray-700">
          Redeem <strong>{reward.name}</strong> for <strong>{reward.pointsRequired} points</strong>?
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Confirm
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
