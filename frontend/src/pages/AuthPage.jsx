import { useNavigate } from "react-router-dom";
import API from "../services/api";
import SignInForm from "../components/SignInForm";

export default function AuthPage() {
  const navigate = useNavigate();

  const handleSignIn = async ({ email, password }) => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }
    try {
      const res = await API.post("/auth/login", {email, password});
      //authentication
    localStorage.setItem("token", res.data.token);
     // Redirect after login
    navigate("/dashboard");
    } catch (err) {
  const backendError =
    err.response?.data?.error || err.response?.data?.message || "Unknown error";
  alert("Login failed: " + backendError);
}
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-gray-50 p-8 rounded-lg shadow-lg w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h1>
        <SignInForm onSignIn={handleSignIn} />
      </div>
    </div>
  );
}
