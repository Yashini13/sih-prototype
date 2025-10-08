import React, { useState } from "react";
import { FileWarning, Send } from "lucide-react";

export default function GrievancesPage() {
  const [complaint, setComplaint] = useState("");
  const [complaintType, setComplaintType] = useState("");

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    if (complaint.length < 10) {
      alert("Details must be at least 10 characters");
      return;
    }
    alert("Complaint submitted successfully ✅");
    setComplaint("");
    setComplaintType("");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <FileWarning className="w-6 h-6 text-red-600" /> File a Grievance
      </h2>

      <form
        onSubmit={handleComplaintSubmit}
        className="bg-white shadow p-6  space-y-4 border mt-4"
      >
        <div>
          <label className="block font-medium mb-1">Complaint Type</label>
          <select
            value={complaintType}
            onChange={(e) => setComplaintType(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
            required
          >
            <option value="">Select</option>
            <option value="document">Document Rejection/Re-upload</option>
            <option value="payment">Payment/Bank Issue</option>
            <option value="delay">Delay in Processing</option>
          </select>
        </div>
        <div>
          <label className="block font-medium mb-1">Details</label>
          <textarea
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
            rows="3"
            required
          />
        </div>
        <button
          type="submit"
          className=" p-2 bg-green-600 text-white rounded-sm flex items-center justify-center gap-1 hover:bg-blue-700"
        >
          <Send className="h-4" /> Submit Complaint
        </button>
      </form>
    </div>
  );
}
