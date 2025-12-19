import React from "react";

export default function UserInfoForm({
  showChangePassword,
  setShowChangePassword,
  currentPassword,
  setCurrentPassword,
  newPassword,
  setNewPassword,
  handlePasswordChange,
}) {
  const [name, setName] = React.useState("John Doe");
  const [email, setEmail] = React.useState("john@example.com");

  const handleSave = () => {
    alert("User information updated successfully!");
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <h2 className="text-lg font-semibold mb-4">User Information</h2>

      <label className="block text-sm mb-1">Name</label>
      <input
        className="w-full border rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="block text-sm mb-1">Email</label>
      <input
        className="w-full border rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Change Password Section */}
      {!showChangePassword && (
        <button
          onClick={() => setShowChangePassword(true)}
          className="mt-4 px-4 py-2 border rounded-md hover:bg-gray-200 transition w-full"
        >
          Change Password
        </button>
      )}

      {showChangePassword && (
        <div className="mt-4">
          <label className="block text-sm mb-1">Current Password</label>
          <input
            type="password"
            className="w-full border rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />

          <label className="block text-sm mb-1">New Password</label>
          <input
            type="password"
            className="w-full border rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <div className="flex gap-3 mb-6">
            <button
              onClick={handlePasswordChange}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Save
            </button>
            <button
              onClick={() => setShowChangePassword(false)}
              className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Save User Info Changes */}
      <button
        onClick={handleSave}
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition w-full"
      >
        Save Changes
      </button>
    </div>
  );
}
