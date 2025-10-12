import React from "react";
import { Outlet, Link } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  MessageSquareWarning,
  User,
  FormInput
} from "lucide-react";

export default function BeneficiaryPage() {
  return (
    <div className="bg-gray-100 min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-70 bg-white border-r hidden md:block">
        <div className="p-4 border-b bg-blue-800">
          <h2 className="text-2xl font-bold text-white">Beneficiary Portal</h2>
        </div>
        <nav className="p-4 space-y-2">
          <Link
            to="/beneficiary"
            className="flex items-center text-lg font-bold gap-3 p-2 border-b text-gray-800 hover:bg-blue-100"
          >
            <LayoutDashboard className="w-5 h-5 text-blue-700" />
            Home
          </Link>
          <Link
            to="/beneficiary/apply"
            className="flex items-center  text-lg font-bold gap-3 p-2 border-b text-gray-800 hover:bg-blue-100"
          >
            <FormInput className="w-5 h-5 text-blue-700" />
            Select Schemes
          </Link>
          <Link
            to="/beneficiary/applicationstatus"
            className="flex items-center text-lg font-bold gap-3 p-2 border-b text-gray-800 hover:bg-blue-100"
          >
            <FileText className="w-5 h-5 text-blue-700" /> Application Status
          </Link>
          <Link
            to="/beneficiary/grievances"
            className="flex items-center text-lg font-bold gap-3 p-2 border-b text-gray-800 hover:bg-blue-100"
          >
            <MessageSquareWarning className="w-5 h-5 text-red-600" />
            Grievances
          </Link>
          <Link
            to="/beneficiary/profile"
            className="flex items-center text-lg font-bold gap-3 p-2 border-b text-gray-800 hover:bg-blue-100"
          >
            <User className="w-5 h-5 text-blue-700" />
            Profile
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}


