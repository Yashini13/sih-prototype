import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import IndiaMap from '../assets/image-2.png';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
} from "recharts";
import { Banknote, Users, Clock, PieChart, ShieldCheck } from "lucide-react";

const data = [
  { name: "Jan", applied: 40, resolved: 20 },
  { name: "Feb", applied: 60, resolved: 35 },
  { name: "Mar", applied: 80, resolved: 50 },
  { name: "Apr", applied: 70, resolved: 55 },
];

const pieData = [
  { name: "Applied", value: 120 },
  { name: "Resolved", value: 80 },
];

const COLORS = ["#0088FE", "#00C49F"];

export default function LandingPage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {/* Header Section */}
      <header className="bg-blue-400 text-white py-8 px-6 shadow-lg">
        <h1 className="text-3xl font-bold">
          DBT System Dashboard for PCR & PoA Acts
        </h1>
        <p className="text-blue-100 mt-2">
          AI-powered monitoring & grievance redressal portal
        </p>
      </header>

      {/* Description + CTA Section */}
      <section className="bg-white shadow rounded-sm mx-6 p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Access Schemes Under PCR Act, PoA Act & Inter-caste Marriage
          Incentives
        </h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          This unified DBT portal allows Beneficiaries, State, and Centre
          authorities to monitor, manage, and disburse scheme-related funds
          effectively with AI-driven compliance and grievance redressal.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/beneficiary-login"
            className="px-6 py-3 bg-blue-600 text-white rounded-sm shadow hover:bg-blue-700"
          >
            Apply as Beneficiary
          </Link>
          <Link
            to="/centre"
            className="px-6 py-3 bg-purple-600 text-white rounded-sm shadow hover:bg-purple-700"
          >
            Login as Funds Distributary Department
          </Link>
          <Link
            to="/state"
            className="px-6 py-3 bg-green-600 text-white rounded-sm shadow hover:bg-green-700"
          >
            Login as State Ministry
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
        <div className="bg-white shadow rounded-sm p-4 flex flex-col items-center">
          {/* <Banknote className="w-8 h-8 text-green-600 mb-2" /> */}
          <h2 className="text-4xl font-bold m-0.5">₹45.7 Cr</h2>
          <p className="text-gray-500 text-sm">Total Funds Disbursed (FYTD)</p>
        </div>

        <div className="bg-white shadow rounded-sm p-4 flex flex-col items-center">
          {/* <Users className="w-8 h-8 text-blue-400 mb-2" /> */}
          <h2 className="text-4xl font-bold m-0.5">1,204</h2>
          <p className="text-gray-500 text-sm">Active Cases</p>
        </div>

        <div className="bg-white shadow rounded-sm p-4 flex flex-col items-center">
          {/* <Clock className="w-8 h-8 text-yellow-600 mb-2" /> */}
          <h2 className="text-4xl font-bold m-0.5">8.5 Days</h2>
          <p className="text-gray-500 text-sm">Avg. Processing Time</p>
        </div>

        <div className="bg-white shadow rounded-sm p-4 flex flex-col items-center">
          {/* <PieChart className="w-8 h-8 text-purple-600 mb-2" /> */}
          <h2 className="text-4xl font-bold m-0.5">78%</h2>
          <p className="text-gray-500 text-sm">Fund Utilization Rate</p>
        </div>
      </section>

      {/* --- New Three-Column Section --- */}
      <div className="flex w-full mb-12 gap-6 ">
        {/* Left Column (Quick Links) */}
        <div className="w-1/4 rounded-sm ml-3 shadow p-6 flex flex-col gap-4 bg-blue-400">
          <h3 className="text-xl font-semibold mb-2">Quick Links</h3>

          <Link
            to="/guidelines"
            className="border  bg-white border-yellow-500  px-4 py-2 text-blue-700 font-medium hover:bg-yellow-500 hover:text-white transition"
          >
            📘 Guidelines for Applicants
          </Link>

          <Link
            to="/grievance"
            className="border  bg-white border-yellow-500  px-4 py-2 text-blue-700 font-medium hover:bg-yellow-500 hover:text-white transition"
          >
            📝 Report a Grievance
          </Link>

          <Link
            to="/schemes"
            className="border  bg-white border-yellow-500  px-4 py-2 text-blue-700 font-medium hover:bg-yellow-500 hover:text-white transition"
          >
            🏛️ Schemes under (MOJSE) Government Schemes
          </Link>

          <Link
            to="/faq"
            className="border  bg-white border-yellow-500 rounded-sm px-4 py-2 text-blue-700 font-medium hover:bg-yellow-500 hover:text-white transition"
          >
            ❓ FAQ
          </Link>
        </div>

        {/* Middle Column (India Map Placeholder) */}
        <div className="w-2/4 bg-white rounded-sm shadow p-6 flex items-center justify-center">
          <div className="h-80 w-full bg-gray-200 flex items-center justify-center rounded">
            <span className="text-gray-500">
              <img src={IndiaMap} alt="ImageMap" className="w-180 h-90"></img>
            </span>
          </div>
        </div>

        {/* Right Column (Charts stacked) */}
        <div className="w-1/4 bg-white rounded-sm shadow p-6 flex flex-col gap-6 mr-3">
          {/* Pie Chart */}
          <div className="h-40 mt-1 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={60}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>

          {/* Line Chart */}
          <div className="h-40 mr-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="applied"
                  stroke="#8884d8"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="resolved"
                  stroke="#82ca9d"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Compliance & Footer */}
      {/* <section className="grid md:grid-cols-2 gap-6 p-6">
        <div className="bg-yellow-50 border border-yellow-300 p-6 rounded-sm shadow">
          <h3 className="font-bold mb-2">Key Alerts & Updates</h3>
          <ul className="text-gray-700 text-sm space-y-1">
            <li>⚠️ High-risk case flagged by AI - Duplicate Claim</li>
            <li>⚠️ Avg. processing time may breach SLA (10 days)</li>
            <li>✅ Automated AI verification cleared 35 new cases</li>
          </ul>
        </div>

        <div className="bg-green-50 border border-green-300 p-6 rounded-sm shadow">
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-600" />
            Compliance Snapshot
          </h3>
          <p className="text-gray-700">
            Automated Compliance Pass: <span className="font-bold">92%</span>
          </p>
          <p className="text-sm text-gray-500">
            Audit Trail: 5 unauthorized attempts blocked by AI.
          </p>
        </div>
      </section> */}

      <footer className="text-center text-gray-500 text-sm py-4 border-t mt-6">
        Accessibility Features | Multi-language | Mobile Friendly
      </footer>
    </div>
  );
}
