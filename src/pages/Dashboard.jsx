import React from "react";

// Simple reusable components
function Card({ title, children }) {
  return (
    <div className="border border-gray-300 bg-white shadow-sm">
      {title && (
        <div className="bg-blue-800 text-white px-4 py-2 text-sm font-semibold">
          {title}
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}

function Badge({ children }) {
  return (
    <span className="px-2 py-1 bg-gray-200 text-gray-800 text-xs border border-gray-400">
      {children}
    </span>
  );
}

// Example sections
function ProfileCard() {
  return (
    <Card title="Applied Scheme">
      <p><strong>Name:</strong> Ramesh Kumar</p>
      <p><strong>User ID:</strong> 12345678</p>
      <p><strong>Scheme Name</strong> PCR 1955</p>
      <p><strong>Location:</strong> Madhya Pradesh</p>
      <p><strong>Registered Mobile:</strong> +91-9876543210</p>
    </Card>
  );
}

function StatusCards() {
  return (
    <Card title="Current Status">
      <ul className="space-y-2 text-sm">
        <li>✅ Application Submitted</li>
        <li>⏳ Verification in Progress</li>
        <li>⌛ Approval Pending</li>
      </ul>
    </Card>
  );
}

function NotificationsList({ compact }) {
  const notifications = [
    "Your application is under review.",
    "New scheme guidelines updated.",
    "Funds release expected next week."
  ];

  return (
    <Card title="Notifications">
      <ul className={`${compact ? "space-y-1 text-sm" : "space-y-2"}`}>
        {notifications.map((note, i) => (
          <li key={i} className="border-b border-dotted border-gray-300 pb-1 last:border-0">
            {note}
          </li>
        ))}
      </ul>
    </Card>
  );
}

// ✅ New Section: Statistics
function Statistics() {
  const stats = [
    { label: "Applications Submitted", value: 2 },
    { label: "Applications Approved", value: 1 },
    { label: "Under Sructiny", value: 1 },
    { label: "Installment 1 - Funds Disbursed", value: "₹10,430" },
    { label: "Installment 2 - Funds Disbursed", value: "₹15,430" },

  ];

  return (
    <Card title="Statistics">
      <ul className="text-sm space-y-2">
        {stats.map((s, i) => (
          <li key={i} className="flex justify-between border-b pb-1 last:border-0">
            <span>{s.label}</span>
            <span className="font-semibold">{s.value}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// ✅ New Section: Quick Links
function QuickLinks() {
  return (
    <Card title="Quick Actions">
      <ul className="space-y-2 text-sm last:border-0">
        <li><a href="#" className="text-blue-700 hover:underline">Download Application Form</a></li>
        <li><a href="#" className="text-blue-700 hover:underline">Track Application Status</a></li>
        <li><a href="#" className="text-blue-700 hover:underline">File a Complaint</a></li>
      </ul>
    </Card>
  );
}

// ✅ New Section: Announcements
function Announcements() {
  const updates = [
    "District-level verification camps will be held from 15th Oct.",
    "Portal maintenance scheduled on 20th Oct, 10 PM - 2 AM.",
    "New benefits added under PoA Act (2025 update)."
  ];

  return (
    <Card title="Announcements">
      <ul className="list-disc ml-5 text-sm space-y-1 text-red-600 font-bold">
        {updates.map((u, i) => (
          <li key={i}>{u}</li>
        ))}
      </ul>
    </Card>
  );
}

export default function DashboardOverview() {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="xl:col-span-2 space-y-6">
          <ProfileCard />
          {/* <StatusCards /> */}
          <Statistics />
          <QuickLinks />
        </div>

        {/* Right Column */}
        <div className="xl:col-span-1 space-y-6">
          <Card title="Schemes">
            <div className="flex items-center justify-between py-1">
              <div>PCR Act</div>
              <Badge>1955</Badge>
            </div>
            <div className="flex items-center justify-between py-1">
              <div>PoA Act</div>
              <Badge>1989</Badge>
            </div>
          </Card>

          <NotificationsList compact />
          <Announcements />
        </div>
      </div>
    </div>
  );
}
