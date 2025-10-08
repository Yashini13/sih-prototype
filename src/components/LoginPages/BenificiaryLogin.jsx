import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import loginLogo from "../../assets/adhar-digilocker.png"; // 🖼️ add an image in assets folder

export default function BeneficiaryLogin() {
  const [aadhaar, setAadhaar] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false); // 👈 state for OTP visibility
  const navigate = useNavigate();

  const handleSendOtp = () => {
    if (mobile.length === 10) {
      // ✅ Dummy OTP request
      alert("OTP sent to " + mobile);
      setShowOtp(true); // show OTP box after sending
    } else {
      alert("Please enter a valid 10-digit mobile number");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // ✅ Dummy login check
    if (aadhaar && mobile && otp) {
      navigate("/beneficiary"); // go to Beneficiary Landing Page
    } else {
      alert("Please enter Aadhaar, Mobile & OTP to login");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md text-center">
          {/* 🖼️ Image above title */}
          <img
            src={loginLogo}
            alt="Beneficiary Login"
            className="mx-auto mb-4 w-60 h-30 object-contain"
          />
          <h2 className="text-2xl font-bold mb-6">
            Direct DigiLocker-Aadhaar Login
          </h2>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-sm font-medium mb-1">
                Aadhaar Number
              </label>
              <input
                type="text"
                placeholder="XXXX-XXXX-XXXX"
                value={aadhaar}
                onChange={(e) => setAadhaar(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Mobile Number
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="10-digit mobile number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Send OTP
                </button>
              </div>
            </div>

            {/* ✅ OTP field only shows after Send OTP */}
            {showOtp && (
              <div>
                <label className="block text-sm font-medium mb-1">OTP</label>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
