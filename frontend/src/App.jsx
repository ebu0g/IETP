import { BrowserRouter, Routes, Route, useLocation, Link, useNavigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import RewardsPage from "./pages/RewardsPage";
import TransactionsPage from "./pages/TransactionsPage";
import ProfilePage from "./pages/ProfilePage";
import AuthPage from "./pages/AuthPage";
import SignupPage from "./pages/SignupPage";
import MainPage from "./pages/MainPage";
import logo from "./assets/logo.jpg"; 
import ProtectedRoute from "./components/ProtectedRoute";

function AppWrapper() {
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthenticated = !!localStorage.getItem("token");

  // Hide navbar on landing / login / signup or if not authenticated
  const hideNavbarPaths = ["/", "/login", "/signup"];
  const shouldHideNavbar = hideNavbarPaths.includes(location.pathname) || !isAuthenticated;

  return (
    <>
{!shouldHideNavbar && (
  <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 bg-[#1E88E5] text-white font-sans z-50">
    {/* Logo + Name */}
    <div className="flex items-center gap-2">
      <img src={logo} alt="RecycleX Logo" className="w-10 h-10" />
      <span className="font-bold text-lg">RecycleX</span>
    </div>

    {/* Navigation Links */}
    <div className="flex gap-6 ml-80">
      <Link to="/dashboard" className="hover:underline">Dashboard</Link>
      <Link to="/rewards" className="hover:underline">Rewards</Link>
      <Link to="/transactions" className="hover:underline">Transactions</Link>
      <Link to="/profile" className="hover:underline">Profile</Link>
    </div>

    {/* Logout Button */}
    <div>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          navigate("/");
        }}
        className="bg-white text-[#1E88E5] px-3 py-1 rounded hover:bg-gray-100 transition"
      >
        Logout
      </button>
    </div>
  </nav>
)}


{/* Page content */}
<div className="min-h-[calc(100vh-64px)] bg-gray-100 pt-20">
  <Routes>
    <Route path="/" element={<MainPage />} />
    <Route path="/login" element={<AuthPage />} />
    <Route path="/signup" element={<SignupPage />} />
    {/* Protected Pages */}
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/rewards"
  element={
    <ProtectedRoute>
      <RewardsPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/transactions"
  element={
    <ProtectedRoute>
      <TransactionsPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  }
/>

  </Routes>
</div>

    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}
