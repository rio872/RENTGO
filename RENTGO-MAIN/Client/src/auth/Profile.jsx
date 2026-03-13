import React, { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  CalendarDays,
  Clock3,
  Camera,
  ShieldCheck,
} from "lucide-react";
import { toast } from "react-toastify";

function Profile() {
  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    mobile: "",
    createdOn: "",
    lastLogin: "",
  });

  useEffect(() => {
    const storedName = localStorage.getItem("name") || "";
    const storedEmail = localStorage.getItem("email") || "";
    const storedMobile = localStorage.getItem("mobile") || "";
    const storedCreatedOn = localStorage.getItem("createdOn") || "";
    const storedLastLogin = localStorage.getItem("lastLogin") || "";

    setFormData({
      username: storedName,
      name: storedName,
      email: storedEmail,
      mobile: storedMobile,
      createdOn: storedCreatedOn,
      lastLogin: storedLastLogin,
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("name", formData.name);
    localStorage.setItem("email", formData.email);
    localStorage.setItem("mobile", formData.mobile);

    toast.success("Profile updated successfully");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-[30px] shadow-2xl overflow-hidden border border-gray-200">
          <div className="relative bg-gradient-to-r from-black via-gray-900 to-gray-700 h-48 md:h-56">
            <div className="absolute inset-0 bg-black/10" />

            <div className="absolute left-1/2 md:left-12 bottom-0 translate-y-1/2 -translate-x-1/2 md:translate-x-0">
              <div className="relative">
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white shadow-xl border-4 border-white flex items-center justify-center">
                  <User className="w-14 h-14 md:w-16 md:h-16 text-gray-700" />
                </div>
                <button
                  type="button"
                  className="absolute bottom-1 right-1 bg-black text-white p-2 rounded-full shadow-lg hover:bg-gray-800 transition"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="absolute right-6 top-6 hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full border border-white/20">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-sm font-medium">User Account</span>
            </div>
          </div>

          <div className="pt-20 md:pt-24 pb-10 px-5 md:px-10">
            <div className="text-center md:text-left md:ml-40 mb-10">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                My Profile
              </h1>
              <p className="text-gray-500 mt-2 text-sm md:text-base">
                Update your personal information and keep your profile details
                up to date.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-3xl p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Account Information
                  </h2>

                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-gray-200">
                      <div className="bg-black text-white p-3 rounded-xl">
                        <CalendarDays className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Created On</p>
                        <p className="text-gray-900 font-medium">
                          {formData.createdOn || "Not available"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-gray-200">
                      <div className="bg-black text-white p-3 rounded-xl">
                        <Clock3 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Last Login</p>
                        <p className="text-gray-900 font-medium">
                          {formData.lastLogin || "Not available"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 shadow-sm">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                    Personal Details
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="relative">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Username
                        </label>
                        <User className="absolute left-4 top-[52px] -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          name="username"
                          value={formData.username}
                          onChange={handleChange}
                          placeholder="Enter Username"
                          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition"
                        />
                      </div>

                      <div className="relative">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name
                        </label>
                        <User className="absolute left-4 top-[52px] -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter Name"
                          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <Mail className="absolute left-4 top-[52px] -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter Email ID"
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition"
                      />
                    </div>

                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile Number
                      </label>
                      <Phone className="absolute left-4 top-[52px] -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="Enter Mobile Number"
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full md:w-auto bg-black text-white px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        Update Profile
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div> 
      </div>
    </div>
  );
}

export default Profile;