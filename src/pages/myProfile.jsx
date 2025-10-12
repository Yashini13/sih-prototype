import React, { useState } from "react";
import { User, Phone, IdCard, CheckCircle, Edit3, Save } from "lucide-react";

const ProfilePage = () => {
  const [profile, setProfile] = useState({
    name: "Ramesh Kumar",
    aadhaar: "XXXX-XXXX-1234",
    phone: "+91 9XXXXXXXX0",
    skills: ["Data Entry", "Customer Support", "Scheme Application"],
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(profile.name);

  const handleSave = () => {
    setProfile((prev) => ({ ...prev, name: editedName }));
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex w-full">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full border border-gray-200">
        <h1 className="text-2xl font-bold text-blue-900 mb-6 ">
          My Profile
        </h1>

        {/* Name Section */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <User className="text-blue-700 w-5 h-5" />
            {isEditing ? (
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="border-b border-blue-500 focus:outline-none text-gray-800 text-lg"
              />
            ) : (
              <span className="text-gray-800 text-lg font-medium">
                {profile.name}
              </span>
            )}
          </div>
          {isEditing ? (
            <button
              onClick={handleSave}
              className="flex items-center gap-1 text-green-600 hover:text-green-700 transition"
            >
              <Save className="w-4 h-4" /> Save
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition"
            >
              <Edit3 className="w-4 h-4" /> Edit
            </button>
          )}
        </div>

        {/* Aadhaar Section */}
        <div className="flex items-center gap-3 mb-5">
          <IdCard className="text-blue-700 w-5 h-5" />
          <div>
            <p className="text-sm text-gray-600">Aadhaar Number</p>
            <p className="text-gray-800 font-medium">{profile.aadhaar}</p>
          </div>
        </div>

        {/* Phone Section */}
        <div className="flex items-center gap-3 mb-5">
          <Phone className="text-blue-700 w-5 h-5" />
          <div>
            <p className="text-sm text-gray-600">Phone Number</p>
            <p className="text-gray-800 font-medium">{profile.phone}</p>
          </div>
        </div>

        {/* Skills Section */}
        {/* <div className="mb-5">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="text-blue-700 w-5 h-5" />
            <p className="text-gray-800 font-semibold">Applied Skills</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div> */}

        {/* Action Buttons */}
        <div className="mt-8 flex ">
          <button className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-blue-700 transition">
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
