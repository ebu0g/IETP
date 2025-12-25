import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import SignUpForm from "../components/SignUpForm";

export default function SignupPage() {
  const navigate = useNavigate();

  const handleSignUp = async ({ fullName, email, password, fydaFanNumber }) => {
    try {
      const res = await API.post("/auth/signup", { fullName, email, password, fydaFanNumber});

      alert("Account created successfully!");

      // Auto-login after signup
      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
    } catch (err) {
      alert("Signup failed: " + (err.response?.data?.message || ""));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-gray-50 p-8 rounded-lg shadow-lg w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Create Account
        </h1>

        <SignUpForm onSignUp={handleSignUp} />

        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
