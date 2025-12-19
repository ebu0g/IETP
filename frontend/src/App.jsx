import { BrowserRouter, Routes, Route, useLocation, Link, useNavigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import RewardsPage from "./pages/RewardsPage";
import TransactionsPage from "./pages/TransactionsPage";
import RVMMapPage from "./pages/RVMMapPage";
import ProfilePage from "./pages/ProfilePage";
import AuthPage from "./pages/AuthPage";
import SignupPage from "./pages/SignupPage";
import MainPage from "./pages/MainPage";
import logo from "./assets/logo.jpg"; // Add your logo path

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
      <Link to="/rvm-map" className="hover:underline">RVM Map</Link>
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
    <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <AuthPage />} />
    <Route path="/rewards" element={isAuthenticated ? <RewardsPage /> : <AuthPage />} />
    <Route path="/transactions" element={isAuthenticated ? <TransactionsPage /> : <AuthPage />} />
    <Route path="/rvm-map" element={isAuthenticated ? <RVMMapPage /> : <AuthPage />} />
    <Route path="/profile" element={isAuthenticated ? <ProfilePage /> : <AuthPage />} />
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
