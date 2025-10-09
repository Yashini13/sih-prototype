import React from 'react';
import logo from '../assets/government-logo.png';
import Ass from '../assets/ASTITVA.png'
import { Languages, Volume2, Type } from 'lucide-react';

function Navbar() {
  return (
    <div className="relative w-full py-2 bg-white flex items-center px-4 border-blue-400 border-4">
      {/* Left Logo + Text */}
      <img src={logo} alt="logo" className="w-30 h-30 object-contain" />
      <img src={Ass} alt="logo" className="w-30 h-30 object-contain" />
      <div className="ml-3">
        <p className="text-black text-xl">
          Department of Social Justice and Empowerment
        </p>
        <p className="text-black font-bold">
          Ministry of Social Justice and Empowerment
        </p>
        <p className="text-black font-bold text-m">
          Government of India
        </p>
      </div>

      {/* Right Controls */}
      <div className="ml-auto flex flex-col items-end gap-3">
        {/* Top Row (Font Size, Screen Reader, Language) */}
        <div className="flex items-center gap-6">
          {/* Font Size */}
          <button className="flex items-center gap-1 text-blue-400 text-lg hover:underline">
            <Type size={20} /> <span>Aa - A</span>
          </button>

          {/* Screen Reader */}
          <button className="flex items-center gap-1 text-blue-400 text-lg hover:underline">
            <Volume2 size={20} /> <span>Screen Reader</span>
          </button>

          {/* Language Dropdown */}
          <div className="flex items-center gap-1 text-blue-400 text-lg cursor-pointer">
            <Languages size={20} />
            <select className="bg-transparent text-blue-400 border-none outline-none cursor-pointer">
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
            </select>
          </div>
        </div>

        {/* Bottom Row (Yellow Buttons) */}
        <div className="flex gap-3 mt-2">
          <button className="px-4 py-2 bg-yellow-600 text-white text-sm font-medium hover:bg-blue-700 transition">
            About POC/PRT Act
          </button>
          <button className="px-4 py-2 bg-yellow-600 text-white text-sm font-medium hover:bg-blue-700 transition">
            Contact Us
          </button>
          <button className="px-4 py-2 bg-yellow-600 text-white text-sm font-medium hover:bg-blue-700 transition">
            Connect Seva Kendra
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
