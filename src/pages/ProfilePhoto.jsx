import React from "react";
import { User } from "lucide-react";

export default function ProfilePage() {
  return (
    <div>
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <User className="w-6 h-6" /> My Profile
      </h2>
      <p className="mt-2 text-gray-600">User details and editable profile section.</p>
    </div>
  );
}
