import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
// Dummy data
const DUMMY_APPS = [
  {
    id: "APP-0001",
    applicantName: "Ravi Kumar",
    state: "Maharashtra",
    amount: 25000,
    status: "Pending",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    phone: "+91 9876543210",
    docs: {
      aadhaar: "/aadhaar-card.jpg",
      casteCert: "/caste-certificate.jpg",
      incomeCert: "/income-certificate.jpg",
      fir: "/fir-document.jpg",
    },
  },
  {
    id: "APP-0002",
    applicantName: "Pooja Sharma",
    state: "Gujarat",
    amount: 18000,
    status: "Approved",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    phone: "+91 9822001122",
    docs: {
      aadhaar: "/aadhaar-card.jpg",
      casteCert: "/caste-certificate.jpg",
      incomeCert: "/income-certificate.jpg",
      fir: "/fir-document.jpg",
    },
  },
  {
    id: "APP-0003",
    applicantName: "Aamir Khan",
    state: "Madhya Pradesh",
    amount: 30000,
    status: "Flagged",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    phone: "+91 9933445566",
    reason: "Document mismatch",
    docs: {
      aadhaar: "/aadhaar-card.jpg",
      casteCert: "/caste-certificate.jpg",
      incomeCert: "/income-certificate.jpg",
      fir: "/fir-document.jpg",
    },
    flags: [{ reason: "Document mismatch", at: new Date().toISOString() }],
  },
  {
    id: "APP-0004",
    applicantName: "Sunita Devi",
    state: "Rajasthan",
    amount: 15000,
    status: "Pending",
    submittedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    phone: "+91 9876000012",
    docs: {
      aadhaar: "/aadhaar-card.jpg",
      casteCert: "/caste-certificate.jpg",
      incomeCert: "/income-certificate.jpg",
      fir: "/fir-document.jpg",
    },
  },
];

function formatINR(n) {
  return new Intl.NumberFormat("en-IN", { 
    style: "currency", 
    currency: "INR", 
    maximumFractionDigits: 0 
  }).format(n);
}

function formatDate(s) {
  const d = new Date(s);
  return d.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function MinistryDashboard() {
  return (
    <>
    <Navbar/>
    <main className="p-6 space-y-6">
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Fund Distribution Ministry Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Review applications, open verified documents, flag discrepancies, and manage approvals.
          </p>
        </div>
      </section>

      <StatsRow />
      <ControlsAndTable />
    </main>
    </>
  );
}

function StatsRow() {
  const [apps] = useState(DUMMY_APPS);

  const total = apps.length;
  const flagged = apps.filter((a) => a.status === "Flagged").length;
  const pending = apps.filter((a) => a.status === "Pending").length;
  const approved = apps.filter((a) => a.status === "Approved").length;
  const totalAmount = apps.reduce((acc, a) => acc + a.amount, 0);

  const statCard = (title, value, desc, borderColor) => (
    <div className={`p-4 border-l-4 ${borderColor} bg-white rounded shadow`}>
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-5xl font-semibold mt-1">{value}</div>
      <div className="text-xs text-gray-400 mt-1">{desc}</div>
    </div>
  );

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCard("Total Applications", total, "Across all states", "border-blue-500")}
      {statCard("Pending Approvals", pending, "Awaiting officer action", "border-yellow-500")}
      {statCard("Approved", approved, "Ready for disbursal", "border-green-500")}
      {statCard("Funds (Total)", formatINR(totalAmount), "Estimated based on applications", "border-purple-500")}
    </div>
  );
}

function ControlsAndTable() {
  const [apps, setApps] = useState(DUMMY_APPS);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [stateFilter, setStateFilter] = useState("all");
  const [sort, setSort] = useState("recent");

  const states = useMemo(() => Array.from(new Set(apps.map((a) => a.state))).sort(), [apps]);

  const filteredApps = useMemo(() => {
    let list = [...apps];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (a) => a.id.toLowerCase().includes(q) || 
               a.applicantName.toLowerCase().includes(q) || 
               a.state.toLowerCase().includes(q)
      );
    }
    if (status !== "all") list = list.filter((a) => a.status === status);
    if (stateFilter !== "all") list = list.filter((a) => a.state === stateFilter);
    
    switch (sort) {
      case "amount-asc":
        list.sort((a, b) => a.amount - b.amount);
        break;
      case "amount-desc":
        list.sort((a, b) => b.amount - a.amount);
        break;
      default:
        list.sort((a, b) => +new Date(b.submittedAt) - +new Date(a.submittedAt));
    }
    return list;
  }, [apps, query, status, stateFilter, sort]);

  const approve = (id) => {
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, status: "Approved" } : a)));
  };

  const flag = (id, reason) => {
    setApps((prev) =>
      prev.map((a) =>
        a.id === id 
          ? { 
              ...a, 
              status: "Flagged", 
              reason, 
              flags: [...(a.flags || []), { reason, at: new Date().toISOString() }] 
            } 
          : a
      )
    );
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap gap-4 p-4 border rounded bg-white shadow bg-amber-300">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Search</label>
          <input
            type="text"
            placeholder="ID, Name, State"
            className="border px-3 py-2 rounded w-60"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">Status</label>
          <select
            className="border px-3 py-2 rounded"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Flagged">Flagged</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">State</label>
          <select
            className="border px-3 py-2 rounded"
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
          >
            <option value="all">All</option>
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">Sort</label>
          <select 
            className="border px-3 py-2 rounded" 
            value={sort} 
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recent">Most Recent</option>
            <option value="amount-asc">Amount (Low to High)</option>
            <option value="amount-desc">Amount (High to Low)</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto border rounded bg-white shadow">
        <table className="w-full table-auto border-collapse">
          <thead className="bg-amber-400">
            <tr>
              <th className="border px-3 py-2 text-left">ID</th>
              <th className="border px-3 py-2 text-left">Applicant</th>
              <th className="border px-3 py-2 text-left">State</th>
              <th className="border px-3 py-2 text-left">Amount</th>
              <th className="border px-3 py-2 text-left">Status</th>
              <th className="border px-3 py-2 text-left">Submitted</th>
              <th className="border px-3 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredApps.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="border px-3 py-2 font-medium">{a.id}</td>
                <td className="border px-3 py-2">
                  <div className="font-medium">{a.applicantName}</div>
                  <div className="text-xs text-gray-500">{a.phone}</div>
                </td>
                <td className="border px-3 py-2">{a.state}</td>
                <td className="border px-3 py-2">{formatINR(a.amount)}</td>
                <td className="border px-3 py-2">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      a.status === "Approved"
                        ? "bg-green-100 text-green-800"
                        : a.status === "Flagged"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {a.status}
                  </span>
                  {a.reason && <div className="text-xs text-yellow-600 mt-1">{a.reason}</div>}
                </td>
                <td className="border px-3 py-2">{formatDate(a.submittedAt)}</td>
                <td className="border px-3 py-2 text-right space-x-2">
                  <DocsModal docs={a.docs} />
                  <FlagModal onSubmit={(reason) => flag(a.id, reason)} />
                  <button
                    className="px-2 py-1 border border-green-600 text-green-600 rounded hover:bg-green-100"
                    onClick={() => approve(a.id)}
                  >
                    Approve
                  </button>
                </td>
              </tr>
            ))}
            {filteredApps.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-4 text-gray-500">
                  No applications match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DocsModal({ docs }) {
  const [open, setOpen] = useState(false);
  
  return (
    <>
      <button
        className="px-2 py-1 border border-blue-600 text-blue-600 rounded hover:bg-blue-100"
        onClick={() => setOpen(true)}
      >
        View Docs
      </button>
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded p-6 w-96 max-h-[80vh] overflow-y-auto">
            <h2 className="text-lg font-semibold mb-2">Applicant Documents</h2>
            <div className="grid gap-3">
              {Object.entries(docs).map(([key, href]) => (
                <div key={key} className="flex justify-between items-center border p-2 rounded">
                  <span className="capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                  <a href={href} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                    Open
                  </a>
                </div>
              ))}
            </div>
            <button className="mt-4 px-4 py-2 bg-gray-200 rounded" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function FlagModal({ onSubmit }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");

  const handleSubmit = () => {
    if (!reason.trim()) return;
    onSubmit(reason.trim());
    setOpen(false);
    setReason("");
  };

  return (
    <>
      <button
        className="px-2 py-1 border border-yellow-600 text-yellow-600 rounded hover:bg-yellow-100"
        onClick={() => setOpen(true)}
      >
        Flag
      </button>
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded p-6 w-80">
            <h2 className="text-lg font-semibold mb-2">Flag Application</h2>
            <p className="text-sm text-gray-500 mb-2">Provide a reason. State Welfare will be notified automatically.</p>
            <input
              type="text"
              placeholder="Reason for flag"
              className="border w-full px-3 py-2 rounded mb-2"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button className="px-3 py-1 bg-gray-200 rounded" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button className="px-3 py-1 bg-yellow-600 text-white rounded" onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}