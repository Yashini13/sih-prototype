import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Camera, Mail, Phone, MapPin } from "lucide-react";

export default function MyProfile() {
  const [profile, setProfile] = useState({
    name: "Yashini Pardeshi",
    role: "Jr. Software Developer",
    email: "yashini@example.com",
    phone: "+91 98765 43210",
    location: "Pune, India",
    avatar: "",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfile({ ...profile, avatar: url });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 flex justify-center">
      <Card className="w-full max-w-3xl shadow-xl rounded-2xl border border-slate-200 bg-white">
        <CardContent className="p-8">
          {/* Profile Header */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className="w-28 h-28 border-4 border-white shadow-md">
                <AvatarImage src={profile.avatar} alt={profile.name} />
                <AvatarFallback className="text-xl font-semibold">
                  {profile.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <label className="absolute bottom-2 right-2 bg-blue-600 p-2 rounded-full text-white cursor-pointer hover:bg-blue-700">
                <Camera className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            </div>
            <h1 className="text-2xl font-bold text-slate-800">
              {profile.name}
            </h1>
            <p className="text-slate-500">{profile.role}</p>
          </div>

          {/* Profile Info */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email
              </label>
              <Input
                name="email"
                value={profile.email}
                onChange={handleChange}
                className="mt-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Phone className="w-4 h-4" /> Phone
              </label>
              <Input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                className="mt-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Location
              </label>
              <Input
                name="location"
                value={profile.location}
                onChange={handleChange}
                className="mt-2"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8 flex justify-end">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 py-2">
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
