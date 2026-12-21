import { useEffect, useState } from "react";
import {
  Users,
  HeartHandshake,
  UserCheck,
  UserPlus,
  LoaderCircle,
  FileCheck2,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import StatCard from "../../Components/StatCard";
import { getAdminDashboardStatsAPI } from "../../Services/AllApi";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminDashboardStatsAPI();
      setStats(response.data.stats);
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="admin" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Admin Overview"
          subtitle="Platform-wide statistics and caregiver management"
          userName="Admin"
          userRole="Platform Administrator"
          avatar="/images/avatar-3.svg"
        />

        <main className="p-4 sm:p-8 space-y-8">

          {loading && (
            <div className="flex justify-center items-center py-20">
              <LoaderCircle className="animate-spin text-[#059669]" size={35} />
              <span className="ml-3 text-slate-600">
                Loading dashboard...
              </span>
            </div>
          )}

          {!loading && error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-red-700">
              {error}
              <button
                onClick={fetchDashboardStats}
                className="ml-3 font-bold underline"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && stats && (
            <>
              {/* Dashboard Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

                <StatCard
                  title="Total Users"
                  value={stats.totalUsers}
                  subtitle="All registered accounts"
                  icon={<Users className="w-5 h-5" />}
                />

                <StatCard
                  title="Total Caregivers"
                  value={stats.totalCaregivers}
                  subtitle="Registered caregivers"
                  icon={<HeartHandshake className="w-5 h-5" />}
                />

                <StatCard
                  title="Elderly Members"
                  value={stats.totalElderly}
                  subtitle="Registered elderly"
                  icon={<UserCheck className="w-5 h-5" />}
                />

                <StatCard
                  title="Family Members"
                  value={stats.totalFamily}
                  subtitle="Family accounts"
                  icon={<UserPlus className="w-5 h-5" />}
                />

              </div>

              {/* Caregiver Statistics */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

                <div className="flex items-center gap-3 mb-6">
                  <FileCheck2 className="text-[#059669]" size={24} />
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Caregiver Applications
                    </h2>
                    <p className="text-sm text-slate-500">
                      Current caregiver approval statistics
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                  <div className="bg-amber-50 rounded-xl p-5">
                    <p className="text-sm text-amber-700 font-medium">
                      Pending Applications
                    </p>
                    <h3 className="text-3xl font-bold text-amber-700 mt-2">
                      {stats.pendingCaregivers}
                    </h3>
                  </div>

                  <div className="bg-green-50 rounded-xl p-5">
                    <p className="text-sm text-green-700 font-medium">
                      Approved Caregivers
                    </p>
                    <h3 className="text-3xl font-bold text-green-700 mt-2">
                      {stats.approvedCaregivers}
                    </h3>
                  </div>

                  <div className="bg-red-50 rounded-xl p-5">
                    <p className="text-sm text-red-700 font-medium">
                      Rejected Applications
                    </p>
                    <h3 className="text-3xl font-bold text-red-700 mt-2">
                      {stats.rejectedCaregivers}
                    </h3>
                  </div>

                </div>

                <Link
                  to="/admin/caregiver-requests"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#14532D] hover:text-[#059669]"
                >
                  Manage Caregivers
                  <ArrowUpRight size={16} />
                </Link>

              </div>

              {/* Platform Overview */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

                <div className="flex items-center gap-2 mb-5">
                  <TrendingUp className="text-[#059669]" size={22} />
                  <h2 className="text-lg font-bold text-slate-900">
                    Platform Overview
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <div className="p-5 rounded-xl bg-slate-50">
                    <p className="text-sm text-slate-500">
                      Total Registered Members
                    </p>
                    <h3 className="text-2xl font-bold text-[#14532D] mt-2">
                      {stats.totalUsers}
                    </h3>
                  </div>

                  <div className="p-5 rounded-xl bg-slate-50">
                    <p className="text-sm text-slate-500">
                      Active Caregivers
                    </p>
                    <h3 className="text-2xl font-bold text-[#14532D] mt-2">
                      {stats.approvedCaregivers}
                    </h3>
                  </div>

                </div>
              </div>

            </>
          )}

        </main>
      </div>
    </div>
  );
}