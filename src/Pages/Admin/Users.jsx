
import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import StatCard from "../../Components/StatCard";

import {
  getAllUsersAPI,
  getAdminDashboardStatsAPI,
} from "../../Services/AllApi";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const [usersResponse, statsResponse] = await Promise.all([
        getAllUsersAPI(),
        getAdminDashboardStatsAPI(),
      ]);

      const usersData =
        usersResponse?.data?.users || usersResponse?.users || [];

      const statsData =
        statsResponse?.data?.stats || statsResponse?.stats || {};

      setUsers(usersData);
      setStats(statsData);
    } catch (error) {
      console.log(error);
      setError(
        error.response?.data?.message || "Unable to fetch platform users."
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers =
    filter === "all"
      ? users
      : users.filter((user) => user.role === filter);

  const getRoleStyle = (role) => {
    switch (role) {
      case "elderly":
        return "bg-emerald-50 text-[#14532D]";
      case "family":
        return "bg-teal-50 text-teal-800";
      case "caregiver":
        return "bg-slate-100 text-slate-800";
      case "admin":
        return "bg-[#14532D] text-white";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getRoleName = (role) => {
    switch (role) {
      case "elderly":
        return "Elderly Person";
      case "family":
        return "Family Member";
      case "caregiver":
        return "Caregiver";
      case "admin":
        return "Admin";
      default:
        return role;
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const filters = [
    { label: "All Roles", value: "all" },
    { label: "Elderly Person", value: "elderly" },
    { label: "Family Member", value: "family" },
    { label: "Caregiver", value: "caregiver" },
    { label: "Admin", value: "admin" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="admin" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="User Management"
          subtitle="Directory of elderly members, connected family members, caregivers, and administrators"
          userName="Administrator"
          userRole="Platform Administrator"
          avatar="/images/avatar-3.svg"
        />

        <main className="p-4 sm:p-8 space-y-7">

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              title="All Registered Accounts"
              value={stats.totalUsers ?? 0}
              subtitle="Registered users excluding admins"
              icon={<Users className="w-6 h-6" />}
            />

            <StatCard
              title="Elderly Members"
              value={stats.totalElderly ?? 0}
              subtitle="Primary care recipients"
              icon={<UserCheck className="w-6 h-6" />}
            />

            <StatCard
              title="Family Member Accounts"
              value={stats.totalFamily ?? 0}
              subtitle="Registered family accounts"
              icon={<HeartHandshake className="w-6 h-6" />}
            />

            <StatCard
              title="Caregiver Accounts"
              value={stats.totalCaregivers ?? 0}
              subtitle="Registered caregivers"
              icon={<ShieldCheck className="w-6 h-6" />}
            />
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Registered Platform Users
                </h2>

                <p className="text-xs text-slate-500 mt-0.5">
                  Showing real user accounts fetched from MongoDB
                </p>
              </div>

              <button
                onClick={fetchUsers}
                className="px-4 py-2 rounded-xl bg-[#14532D] text-white text-xs font-bold hover:bg-emerald-800"
              >
                Refresh Users
              </button>
            </div>

            {/* Role Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {filters.map((item) => (
                <button
                  key={item.value}
                  onClick={() => setFilter(item.value)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    filter === item.value
                      ? "bg-emerald-50 text-[#14532D] border-emerald-200"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Loading */}
            {loading && (
              <div className="py-12 text-center text-slate-500">
                Loading users from database...
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="p-5 rounded-xl bg-red-50 text-red-700 text-sm">
                {error}
                <button
                  onClick={fetchUsers}
                  className="block mt-3 font-bold underline"
                >
                  Try again
                </button>
              </div>
            )}

            {/* Table */}
            {!loading && !error && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">

                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 pr-4">User &amp; ID</th>
                      <th className="py-3.5 pr-4">Email</th>
                      <th className="py-3.5 pr-4">Role</th>
                      <th className="py-3.5 pr-4">Registered Date</th>
                      <th className="py-3.5">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((user) => (
                        <tr
                          key={user._id}
                          className="hover:bg-slate-50/70"
                        >
                          <td className="py-4 pr-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#14532D] flex items-center justify-center font-bold">
                                {user.userName?.charAt(0)?.toUpperCase() || "U"}
                              </div>

                              <div>
                                <p className="font-bold text-slate-900">
                                  {user.userName}
                                </p>

                                <p className="text-xs text-slate-500">
                                  ID: {user._id}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="py-4 pr-4 text-slate-600">
                            {user.email}
                          </td>

                          <td className="py-4 pr-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold ${getRoleStyle(
                                user.role
                              )}`}
                            >
                              {getRoleName(user.role)}
                            </span>
                          </td>

                          <td className="py-4 pr-4 text-slate-600">
                            {formatDate(user.createdAt)}
                          </td>

                          <td className="py-4">
                            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                              Registered
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="5"
                          className="py-12 text-center text-slate-500"
                        >
                          No users found for this role.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {!loading && !error && (
              <p className="text-xs text-slate-500 mt-5">
                Showing {filteredUsers.length} of {users.length} accounts.
              </p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
