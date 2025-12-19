import { useNavigate } from "react-router-dom";
import SignInForm from "../components/SignInForm";

export default function AuthPage() {
  const navigate = useNavigate();

  const handleSignIn = ({ email, password }) => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // Fake authentication
    localStorage.setItem("token", "fake-jwt-token");

    // Redirect after login
    navigate("/dashboard");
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
