import React, { useState, useMemo } from "react";
import Navbar from "../Navbar";
export default function StateWelfareDashboard() {
  const initialRows = [
    {
      id: "APP-2025-0001",
      name: "Sunita Devi",
      phone: "+91 98765 43210",
      reason: "Mismatch in address between Aadhaar and application",
      status: "FLAGGED",
      submittedAt: "2025-10-01T09:30:00Z",
      docs: {
        aadhaar: "/aadhaar-card.jpg",
        casteCert: "/caste-certificate.jpg",
        incomeCert: "/income-certificate.jpg",
        fir: "/fir-document.jpg",
      },
    },
    {
      id: "APP-2025-0002",
      name: "Ravi Kumar",
      phone: "+91 99887 66554",
      reason: "Income certificate unreadable – re-upload required",
      status: "CONTACTED",
      submittedAt: "2025-10-02T11:15:00Z",
      docs: {
        aadhaar: "/aadhaar-card.jpg",
        casteCert: "/caste-certificate.jpg",
        incomeCert: "/income-certificate.jpg",
        fir: "/fir-document.jpg",
      },
    },
    {
      id: "APP-2025-0003",
      name: "Asha Patil",
      phone: "+91 91234 56780",
      reason: "FIR reference number missing",
      status: "RESOLVED",
      submittedAt: "2025-10-03T14:45:00Z",
      docs: {
        aadhaar: "/aadhaar-card.jpg",
        casteCert: "/caste-certificate.jpg",
        incomeCert: "/income-certificate.jpg",
        fir: "/fir-document.jpg",
      },
    },
    {
      id: "APP-2025-0004",
      name: "Imran Khan",
      phone: "+91 90123 45678",
      reason: "Caste certificate expired; needs renewal",
      status: "FLAGGED",
      submittedAt: "2025-10-04T08:00:00Z",
      docs: {
        aadhaar: "/aadhaar-card.jpg",
        casteCert: "/caste-certificate.jpg",
        incomeCert: "/income-certificate.jpg",
        fir: "/fir-document.jpg",
      },
    },
  ];

  const [rows, setRows] = useState(initialRows);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("recent");
  const [viewDocs, setViewDocs] = useState(null);

  const totals = useMemo(() => {
    const flagged = rows.filter((r) => r.status === "FLAGGED").length;
    const contacted = rows.filter((r) => r.status === "CONTACTED").length;
    const resolved = rows.filter((r) => r.status === "RESOLVED").length;
    return { flagged, contacted, resolved, total: rows.length };
  }, [rows]);

  const filtered = useMemo(() => {
    let data = rows;
    if (statusFilter !== "ALL") {
      data = data.filter((r) => r.status === statusFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (r) =>
          r.id.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q) ||
          r.reason.toLowerCase().includes(q) ||
          r.phone.replace(/\s+/g, "").includes(q.replace(/\s+/g, ""))
      );
    }
    data = [...data].sort((a, b) => {
      const da = new Date(a.submittedAt).getTime();
      const db = new Date(b.submittedAt).getTime();
      return sortBy === "recent" ? db - da : da - db;
    });
    return data;
  }, [rows, search, statusFilter, sortBy]);

  const updateStatus = (id, next) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: next } : r)));
  };

  return (
    <>
    <Navbar/>
    <div className="p-6 space-y-6">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:justify-between md:items-center border-b-2">
        <div>
          <h1 className="text-2xl font-semibold">District-Level Officer Dashboard</h1>
          <p className="mt-1 text-gray-600">
            Manage flagged applications, contact applicants, and track resolutions.
          </p>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {["FLAGGED", "CONTACTED", "RESOLVED", "ALL"].map((status) => (
          <div key={status} className="p-4 border rounded">
            <div className="text-sm text-gray-500">{status === "ALL" ? "Total" : status}</div>
            <div className="mt-2 text-4xl font-bold">
              {status === "FLAGGED"
                ? totals.flagged
                : status === "CONTACTED"
                ? totals.contacted
                : status === "RESOLVED"
                ? totals.resolved
                : totals.total}
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-end">
        <div>
          <label className="block text-sm mb-1">Search</label>
          <input
            className="border px-3 py-2 rounded w-64"
            placeholder="Search by ID, phone, reason"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Status</label>
          <select
            className="border px-3 py-2 rounded"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All</option>
            <option value="FLAGGED">Flagged</option>
            <option value="CONTACTED">Contacted</option>
            <option value="RESOLVED">Resolved</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">Sort</label>
          <select
            className="border px-3 py-2 rounded"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recent">Most Recent</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <table className="w-full border-collapse border border-gray-300 mt-4">
        <thead>
          <tr className="bg-yellow-400">
            <th className="border p-2 text-left">DBT ID</th>
            <th className="border p-2 text-left">Phone</th>
            <th className="border p-2 text-left">Reason</th>
            <th className="border p-2 text-left">Submitted</th>
            <th className="border p-2 text-left">Status</th>
            <th className="border p-2 text-left">Action</th>

          </tr>
        </thead>
        <tbody>
          {filtered.map((r) => {
            const date = new Date(r.submittedAt);
            return (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="border p-2">{r.id}</td>
                <td className="border p-2">{r.phone}</td>
                <td className="border p-2">{r.reason}</td>
                <td className="border p-2">
                  {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </td>
                <td className="border p-2">{r.status}</td>
                <td className="border p-2 flex gap-2">
                  <button
                    className="px-2 py-1 border rounded text-sm"
                    onClick={() => setViewDocs(r)}
                  >
                    View Docs
                  </button>
                  {r.status === "FLAGGED" && (
                    <button
                      className="px-2 py-1 border rounded text-sm bg-blue-400"
                      onClick={() => updateStatus(r.id, "CONTACTED")}
                    >
                      Mark Contacted
                    </button>
                  )}
                  {r.status !== "RESOLVED" && (
                    <button
                      className="px-2 py-1 border rounded text-sm bg-green-500"
                      onClick={() => updateStatus(r.id, "RESOLVED")}
                    >
                      Mark Resolved
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Document Modal */}
      {viewDocs && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-96">
            <h2 className="text-lg font-bold mb-2">Applicant Documents</h2>
            <ul className="space-y-2 mb-4">
              <li>
                <a href={viewDocs.docs.aadhaar} target="_blank" rel="noreferrer" className="text-blue-800 underline">
                  Aadhaar
                </a>
              </li>
              <li>
                <a href={viewDocs.docs.casteCert} target="_blank" rel="noreferrer" className="text-blue-800 underline">
                  Caste Certificate
                </a>
              </li>
              <li>
                <a href={viewDocs.docs.incomeCert} target="_blank" rel="noreferrer" className="text-blue-800 underline">
                  Income Certificate
                </a>
              </li>
              <li>
                <a href={viewDocs.docs.fir} target="_blank" rel="noreferrer" className="text-blue-800 underline">
                  FIR Document
                </a>
              </li>
            </ul>
            <p className="mb-4 text-gray-700">{viewDocs.reason}</p>
            <button
              className="px-4 py-2 bg-gray-200 rounded"
              onClick={() => setViewDocs(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
