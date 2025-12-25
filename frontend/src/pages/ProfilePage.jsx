import { useState } from "react";
import API from "../services/api";
import UserInfoForm from "../components/UserInfoForm";


export default function ProfilePage() {
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

const handlePasswordChange = async () => {
  if (!currentPassword || !newPassword) {
    alert("Please fill all password fields");
    return;
  }

  try {
    const res = await API.put("/users/change-password", {
      currentPassword,
      newPassword,
    });

    if (res.data.status === "success") {
      alert(res.data.message); // "Password updated successfully"
      setCurrentPassword("");
      setNewPassword("");
      setShowChangePassword(false);
    } else {
      alert("Password change failed: " + (res.data.message || "Unknown error"));
    }
  } catch (err) {
    const backendError =
      err.response?.data?.error || err.response?.data?.message || "Unknown error";
    alert("Password change failed: " + backendError);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Profile</h1>

        <UserInfoForm
          showChangePassword={showChangePassword}
          setShowChangePassword={setShowChangePassword}
          currentPassword={currentPassword}
          setCurrentPassword={setCurrentPassword}
          newPassword={newPassword}
          setNewPassword={setNewPassword}
          handlePasswordChange={handlePasswordChange}
        />
      </div>
    </div>
  );
}
