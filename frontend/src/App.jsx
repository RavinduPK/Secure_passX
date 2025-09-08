import React, { useState } from "react";
import { Copy, CheckCircle } from "lucide-react"; // Import icons for copy and success

function App() {
  // ----------------------
  // State variables
  // ----------------------
  const [password, setPassword] = useState(""); // Stores the password input by the user
  const [strength, setStrength] = useState(""); // Stores the strength result of the password
  const [generatedPassword, setGeneratedPassword] = useState(""); // Stores the generated password
  const [copied, setCopied] = useState(false); // Tracks whether the generated password has been copied

  // ----------------------
  // Function to check password strength
  // ----------------------
  const checkStrength = async () => {
    // Send a POST request to the Flask backend
    const response = await fetch("http://127.0.0.1:5000/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }), // Send password as JSON
    });
    const data = await response.json(); // Parse JSON response
    setStrength(data.strength); // Update state with the returned strength
  };

  // ----------------------
  // Function to generate a strong password
  // ----------------------
  const generatePassword = async () => {
    // Send a GET request to the backend
    const response = await fetch("http://127.0.0.1:5000/generate?length=12");
    const data = await response.json(); // Parse JSON response
    setGeneratedPassword(data.password); // Update state with the generated password
  };

  // ----------------------
  // Function to copy generated password to clipboard
  // ----------------------
  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPassword); // Copy text to clipboard
    setCopied(true); // Show copied icon
    setTimeout(() => setCopied(false), 2000); // Reset copied status after 2 seconds
  };

  // ----------------------
  // Mapping password strength to colors
  // ----------------------
  const strengthColors = {
    Weak: "bg-red-500", // Red for weak passwords
    Medium: "bg-yellow-500", // Yellow for medium passwords
    Strong: "bg-green-500", // Green for strong passwords
  };

  // ----------------------
  // JSX (UI) rendering
  // ----------------------
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      {/* Main card container */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 space-y-6">
        {/* Header */}
        <h1 className="text-3xl font-extrabold text-center text-gray-800">
          🔒 Secure PassX
        </h1>
        <p className="text-center text-gray-500">
          Check password strength or generate a secure one instantly
        </p>

        {/* ----------------------
            Password Strength Checker Section
        ---------------------- */}
        <div className="space-y-3">
          {/* Input for password */}
          <input
            type="text"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} // Update state on input
            className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
          {/* Button to check strength */}
          <button
            onClick={checkStrength}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Check Strength
          </button>

          {/* Display password strength */}
          {strength && (
            <div className="mt-3">
              <p className="text-gray-700 font-medium">
                Password Strength: <span className="font-bold">{strength}</span>
              </p>
              {/* Strength meter bar */}
              <div className="w-full h-2 bg-gray-200 rounded-full mt-1">
                <div
                  className={`h-2 rounded-full ${strengthColors[strength]}`}
                  style={{
                    width:
                      strength === "Weak"
                        ? "33%" // Weak passwords show 33% filled
                        : strength === "Medium"
                        ? "66%" // Medium passwords show 66% filled
                        : "100%", // Strong passwords show 100% filled
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <hr className="border-gray-200" />

        {/* ----------------------
            Password Generator Section
        ---------------------- */}
        <div className="space-y-3">
          {/* Button to generate password */}
          <button
            onClick={generatePassword}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Generate Password
          </button>

          {/* Display generated password and copy button */}
          {generatedPassword && (
            <div className="flex items-center justify-between bg-gray-100 p-3 rounded-lg">
              {/* Show generated password */}
              <p className="text-gray-800 font-mono break-all">
                {generatedPassword}
              </p>
              {/* Copy button with icon */}
              <button
                onClick={copyToClipboard}
                className="ml-3 p-2 rounded-full hover:bg-gray-200 transition"
              >
                {copied ? (
                  <CheckCircle className="text-green-600" size={20} />
                ) : (
                  <Copy className="text-gray-600" size={20} />
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
