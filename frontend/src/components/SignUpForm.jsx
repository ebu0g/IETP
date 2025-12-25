import { useState } from "react";

export default function SignUpForm({ onSignUp }) {
  const [fullName, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fydaFanNumber, setFydaFanNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignUp({ fullName, email, password, fydaFanNumber });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
        <input
        type="text"
        fullName="fydaFanNumber"
        placeholder="Fyda Fan Number"
        value={fydaFanNumber}
        onChange={(e) => setFydaFanNumber(e.target.value)}
        className="w-full p-2 border rounded"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <button
        type="submit"
        className="w-full bg-gray-200 text-gray-900 py-2 rounded-md hover:bg-gray-300 transition font-semibold"
      >
        Sign Up
      </button>
    </form>
  );
}
