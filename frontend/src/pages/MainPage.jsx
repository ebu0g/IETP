import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/image.jpg"; // Hero background image
import logo from "../assets/logo.jpg"; // Logo image

const features = [
  { id: 1, title: "Track Points", description: "Easily track your recycling points in real time." },
  { id: 2, title: "Redeem Rewards", description: "Redeem your points for exciting rewards." },
];

const MainPage = () => {
  return (
    <div className="relative min-h-screen">

      {/* Hero Image as full background */}
      <div
        className="fixed inset-0 w-full h-full bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>

      {/* Navbar */}
      <nav className="w-full flex items-center justify-between p-4 bg-[#1E88E5] fixed top-0 left-0 z-20">
        <div className="flex items-center gap-2">
          <img src={logo} alt="RecycleX Logo" className="w-10 h-10" />
          <span className="text-white text-xl font-bold">RecycleX</span>
        </div>
        <div className="flex gap-4">
          <Link
            to="/login"
            className="bg-white text-[#1E88E5] px-3 py-1 rounded hover:bg-gray-100 transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-white text-[#1E88E5] px-3 py-1 rounded hover:bg-gray-100 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

{/* Hero Content */}
<div className="relative z-0 flex flex-col items-center justify-center min-h-screen px-6 text-center text-white space-y-6">
<div className="bg-black bg-opacity-50 p-6 rounded-lg inline-block">
  <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
    Welcome to RecycleX
  </h1>
  <p className="text-lg md:text-xl text-white drop-shadow-md">
    Recycle, Earn Points, and Redeem Rewards!
  </p>
</div>


  {/* Buttons */}
  <div className="flex justify-center gap-6">
    <Link to="/login">
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded transition text-lg">
        Login
      </button>
    </Link>
    <Link to="/signup">
      <button className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-8 py-3 rounded transition text-lg">
        Sign Up
      </button>
    </Link>
  </div>
</div>

{/* Features Section */}
<div className="relative z-0 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto text-center py-12">
  {features.map((f, index) => {
    const colors = ["bg-blue-500", "bg-green-500", "bg-yellow-500"];
    const hoverColors = ["hover:bg-blue-600", "hover:bg-green-600", "hover:bg-yellow-600"];
    return (
      <div
        key={f.id}
        className={`p-6 rounded-lg shadow-md transition transform hover:-translate-y-2 ${colors[index % colors.length]} ${hoverColors[index % colors.length]} text-white`}
      >
        <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
        <p>{f.description}</p>
      </div>
    );
  })}
</div>


    </div>
  );
};

export default MainPage;
