"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface ManagedUser {
  _id: string;
  name: string;
  email: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  packageStatus: "none" | "basic" | "standard" | "premium";
  isSeized: boolean;
  createdAt: string;
}

interface SiteConfig {
  email: string;
  phone: string;
  address: string;
}

export default function AdminDashboard() {
  const { user, loading, showToast } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"users" | "config">("users");
  const [usersList, setUsersList] = useState<ManagedUser[]>([]);
  const [fetchingUsers, setFetchingUsers] = useState(false);

  // Site Config Form State
  const [siteConfig, setSiteConfig] = useState<SiteConfig>({
    email: "",
    phone: "",
    address: "",
  });
  const [updatingConfig, setUpdatingConfig] = useState(false);

  // Authenticate Admin
  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "admin") {
        showToast("Unauthorized. Administrators only.", "error");
        router.push("/login");
      }
    }
  }, [user, loading, router]);

  // Fetch Users & Config data
  const fetchUsers = async () => {
    setFetchingUsers(true);
    try {
      const res = await fetch("/api/admin/users");
      if (res.ok) {
        const data = await res.json();
        setUsersList(data.users || []);
      } else {
        showToast("Failed to fetch users", "error");
      }
    } catch (err) {
      showToast("Network error fetching users", "error");
    } finally {
      setFetchingUsers(false);
    }
  };

  const fetchConfig = async () => {
    try {
      const res = await fetch("/api/admin/config");
      if (res.ok) {
        const data = await res.json();
        if (data.config) {
          setSiteConfig({
            email: data.config.email || "",
            phone: data.config.phone || "",
            address: data.config.address || "",
          });
        }
      }
    } catch (err) {
      console.error("Error loading config:", err);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") {
      fetchUsers();
      fetchConfig();
    }
  }, [user]);

  // Actions
  const handleToggleSeize = async (userId: string, currentSeized: boolean) => {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, isSeized: !currentSeized }),
      });

      const data = await res.json();
      if (res.ok) {
        showToast(
          `Subscription successfully ${!currentSeized ? "seized" : "restored"}`,
          "success"
        );
        // Update local state
        setUsersList((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, isSeized: !currentSeized } : u))
        );
      } else {
        showToast(data.error || "Failed to update package status", "error");
      }
    } catch (err) {
      showToast("Network error updating package status", "error");
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to permanently delete this user?")) return;

    try {
      const res = await fetch(`/api/admin/users?id=${userId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (res.ok) {
        showToast("User account deleted successfully", "success");
        setUsersList((prev) => prev.filter((u) => u._id !== userId));
      } else {
        showToast(data.error || "Failed to delete user", "error");
      }
    } catch (err) {
      showToast("Network error deleting user", "error");
    }
  };

  const handleConfigSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdatingConfig(true);
    try {
      const res = await fetch("/api/admin/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteConfig),
      });

      const data = await res.json();
      if (res.ok) {
        showToast("Website contact info updated successfully!", "success");
      } else {
        showToast(data.error || "Failed to update configuration", "error");
      }
    } catch (err) {
      showToast("Network error updating configurations", "error");
    } finally {
      setUpdatingConfig(false);
    }
  };

  if (loading || !user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-peach/10">
        <span className="w-10 h-10 border-4 border-maroon border-t-transparent rounded-full animate-spin"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-peach/20 py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-8 mb-10 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-maroon mb-1">Admin Control Room</h1>
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">
              Manage DigiBullion Users, Subscriptions, and Site Settings
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("users")}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm tracking-wide transition-all cursor-pointer ${
                activeTab === "users"
                  ? "bg-maroon text-white shadow-md shadow-maroon/20"
                  : "bg-white text-maroon hover:bg-peach"
              }`}
            >
              Users & Packages
            </button>
            <button
              onClick={() => setActiveTab("config")}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm tracking-wide transition-all cursor-pointer ${
                activeTab === "config"
                  ? "bg-maroon text-white shadow-md shadow-maroon/20"
                  : "bg-white text-maroon hover:bg-peach"
              }`}
            >
              Website Info Settings
            </button>
          </div>
        </div>

        {/* Tab 1: User Management */}
        {activeTab === "users" && (
          <div className="bg-white rounded-[30px] p-6 md:p-8 shadow-2xl border border-peach-dark">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-maroon uppercase tracking-wider">Registered Client Base</h2>
              <button
                onClick={fetchUsers}
                className="text-xs font-bold text-gold hover:text-gold-dark flex items-center gap-1 uppercase tracking-wide cursor-pointer"
              >
                🔄 Refresh List
              </button>
            </div>

            {fetchingUsers ? (
              <div className="flex justify-center py-20">
                <span className="w-8 h-8 border-4 border-maroon border-t-transparent rounded-full animate-spin"></span>
              </div>
            ) : usersList.length === 0 ? (
              <div className="text-center py-20 text-gray-400 font-bold uppercase text-xs tracking-wider">
                No standard user accounts found in database.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px] tracking-wider pb-4">
                      <th className="py-4">Profile</th>
                      <th className="py-4">Details</th>
                      <th className="py-4">Subscription</th>
                      <th className="py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.map((client) => (
                      <tr key={client._id} className="border-b border-gray-50 last:border-0 hover:bg-peach/10">
                        {/* Column 1: Username & Full Name */}
                        <td className="py-5 pr-4">
                          <div className="font-black text-maroon text-md leading-tight">{client.fullName}</div>
                          <div className="text-xs text-gray-400 font-bold mt-0.5">@{client.name}</div>
                        </td>
                        {/* Column 2: Age, Exp, Email, Desc */}
                        <td className="py-5 pr-4 max-w-sm">
                          <div className="text-xs font-bold text-gray-600 mb-1">
                            {client.email} | Age: {client.age} | Exp: {client.experience || "None"}
                          </div>
                          {client.description && (
                            <div className="text-xs text-gray-400 italic line-clamp-1">"{client.description}"</div>
                          )}
                        </td>
                        {/* Column 3: Package Status */}
                        <td className="py-5 pr-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-[10px] uppercase font-black tracking-wider ${
                              client.packageStatus === "premium"
                                ? "bg-purple-100 text-purple-800"
                                : client.packageStatus === "standard"
                                ? "bg-gold/20 text-gold-dark"
                                : client.packageStatus === "basic"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {client.packageStatus || "None"}
                          </span>
                          {client.isSeized && (
                            <span className="block text-[9px] text-red-500 font-black uppercase mt-1">
                              [Seized temporarily]
                            </span>
                          )}
                        </td>
                        {/* Column 4: Seize / Delete Actions */}
                        <td className="py-5">
                          <div className="flex items-center gap-3">
                            {client.packageStatus !== "none" && (
                              <button
                                onClick={() => handleToggleSeize(client._id, client.isSeized)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                  client.isSeized
                                    ? "bg-green-50 hover:bg-green-100 text-green-700 border border-green-200"
                                    : "bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200"
                                }`}
                              >
                                {client.isSeized ? "Restore Plan" : "Seize Plan"}
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteUser(client._id)}
                              className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Site Configuration */}
        {activeTab === "config" && (
          <div className="bg-white rounded-[30px] p-6 md:p-8 shadow-2xl border border-peach-dark max-w-xl">
            <h2 className="text-xl font-black text-maroon uppercase tracking-wider mb-6">
              Update Main Contact Details
            </h2>
            <form onSubmit={handleConfigSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">
                  Contact Email Address
                </label>
                <input
                  type="email"
                  value={siteConfig.email}
                  onChange={(e) => setSiteConfig({ ...siteConfig, email: e.target.value })}
                  placeholder="e.g. support@digibullion.com"
                  className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">
                  Contact Phone Number
                </label>
                <input
                  type="text"
                  value={siteConfig.phone}
                  onChange={(e) => setSiteConfig({ ...siteConfig, phone: e.target.value })}
                  placeholder="e.g. +91 98765 43210"
                  className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">
                  Office Location / Address
                </label>
                <textarea
                  value={siteConfig.address}
                  onChange={(e) => setSiteConfig({ ...siteConfig, address: e.target.value })}
                  placeholder="e.g. 456 Gold Avenue, Finance Bay, NY"
                  rows={3}
                  className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={updatingConfig}
                className="bg-maroon hover:bg-maroon-dark disabled:bg-gray-300 text-white font-black py-4.5 rounded-2xl transition-all shadow-xl shadow-maroon/20 text-sm uppercase tracking-wide mt-2 flex items-center justify-center cursor-pointer"
              >
                {updatingConfig ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  "SAVE CONFIGURATION"
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
