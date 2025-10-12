import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import IndiaMap from '../assets/map.jpg';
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
  { name: "Jan", Under_Scrutiny: 40, Application_Resolved: 20 },
  { name: "Feb", Under_Scrutiny: 60, Application_Resolved: 35 },
  { name: "Mar", Under_Scrutiny: 80, Application_Resolved: 50 },
  { name: "Apr", Under_Scrutiny: 70, Application_Resolved: 55 },
];

const pieData = [
  { name: "Under_Scrutiny", value: 120 },
  { name: "Application_Resolved", value: 80 },
];

const COLORS = ["#0088FE", "#00C49F"];

export default function LandingPage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {/* Header Section */}
      <header className="bg-blue-600 text-white py-8 px-6 shadow-lg ">
        <img className="" src=""/>
        <h1 className="text-3xl font-bold">
          Astitva Nyay Portal
        </h1>
        <p className="text-gray-100 mt-2 font-bold text-xl">
         अनुसूचित जाति/अनुसूचित जनजाति के उम्मीदवारों के लिए शिकायत एवं निवारण पोर्टल
        </p>
        <p className="text-white mt-3 ">
          Unified DBT Seva portal helping SC/ST Beneficiaries Access Support Easily and with Transperency supporting right to Dignified Lives".
        </p>
      </header>

      {/* Description + CTA Section */}
      <section className="bg-white shadow rounded-sm  p-8 text-center">
        <div className="border-b mb-2">
          <h2 className="text-2xl font-bold mb-4">
          Access Schemes Under The Protection of Civil Rights (PCR) Act 1955/ Scheduled Castes and the Scheduled Tribes (Prevention of Atrocities) Act, 1989
        </h2>

        </div>
        {/* <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/beneficiary-login"
            className="px-8 py-3 bg-blue-600 text-white hover:bg-blue-700"
          >
            Apply as Beneficiary
          </Link>
          <Link
            to="/centre"
            className="px-6 py-3 bg-purple-600 text-white hover:bg-purple-700"
          >
            Login as Funds Distributary Department
          </Link>
          <Link
            to="/state"
            className="px-6 py-3 bg-green-600 text-white hover:bg-green-700"
          >
            Login as State Ministry
          </Link>
        </div> */}
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          <Link
            to="/beneficiary-login"
            className="px-8 py-4 bg-yellow-600 text-white font-bold text-xl hover:bg-amber-700 "
          >
            Apply as Beneficiary
          </Link>
          <Link
            to="/centre"
            className="px-6 py-4 bg-green-600 text-white font-bold text-xl hover:bg-amber-700 "
          >
            Login as Social Welfare Department
          </Link>
          <Link
            to="/state"
            className="px-6 py-4 bg-purple-600 text-white font-bold text-xl hover:bg-purple-700"
          >
            Login as District Level Officer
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
        {/* Left Column (Quick Links - Gov Style English Only) */}
<div className="w-1/4 ml-3 rounded-sm border border-gray-300 bg-blue-400 shadow-sm p-5 flex flex-col gap-3">
  <h3 className="text-xl font-bold text-white border-sm border-gray-300 pb-2">
    Quick Links
  </h3>

  <Link
    to="/guidelines"
    className="px-3 py-2 text-sm font-medium bg-white text-blue-900 border border-gray-300 rounded-sm hover:bg-yellow-400 transition"
  >
    Guidelines for Applicants
  </Link>

  <Link
    to="/grievance"
    className="px-3 py-2 text-sm font-medium  bg-white text-blue-900 border border-gray-300 rounded-sm hover:bg-yellow-400 transition"
  >
    Report a Grievance
  </Link>

  <Link
    to="/schemes"
    className="px-3 py-2 text-sm font-medium  bg-white  text-blue-900 border border-gray-300 rounded-sm hover:bg-yellow-400 transition"
  >
    Government Schemes (MOJSE)
  </Link>

  <Link
    to="/faq"
    className="px-3 py-2 text-sm font-medium  bg-white text-blue-900 border border-gray-300 rounded-sm hover:bg-yellow-400 transition"
  >
    Frequently Asked Questions (FAQ)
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
        {/* Right Column (Charts - Clean Gov Style) */}
<div className="w-1/4 bg-white border border-gray-300 rounded-sm p-4 flex flex-col gap-4 mr-3">
  {/* Pie Chart */}
  <div className="h-60">
    <ResponsiveContainer width="100%" height="100%">
      <RePieChart>
        <Pie
          data={pieData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={55}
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
  <div className="h-40">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="2 2" stroke="#e0e0e0" />
        <XAxis dataKey="name" fontSize={12} />
        <YAxis fontSize={12} />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="Under_Scrutiny"
          stroke="#1d4ed8" // gov-style blue
          strokeWidth={2}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="Application_Resolved"
          stroke="#16a34a" // gov-style green
          strokeWidth={2}
          dot={false}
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
