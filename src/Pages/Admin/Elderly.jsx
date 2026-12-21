
import { useEffect, useState } from "react";
import {
  UserCheck,
  Users,
  CheckCircle2,
  HeartHandshake,
  RefreshCw,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import StatCard from "../../Components/StatCard";

import { getAllElderlyForAdminAPI } from "../../Services/AllApi";

export default function AdminElderly() {
  const [elderlyMembers, setElderlyMembers] = useState([]);
  const [stats, setStats] = useState({
    totalElderly: 0,
    familyLinked: 0,
    caregiverMatched: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchElderlyMembers();
  }, []);

  const fetchElderlyMembers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllElderlyForAdminAPI();

      const data = response?.data || response;

      setElderlyMembers(data.elderlyMembers || []);
      setStats(data.stats || {
        totalElderly: 0,
        familyLinked: 0,
        caregiverMatched: 0,
      });
    } catch (error) {
      console.log(error);
      setError(
        error.response?.data?.message ||
          "Unable to fetch elderly members."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatCaregiver = (caregivers) => {
    if (!caregivers || caregivers.length === 0) {
      return "Not assigned";
    }

    return caregivers.map((caregiver) => caregiver.name).join(", ");
  };

  const formatFamily = (familyMembers) => {
    if (!familyMembers || familyMembers.length === 0) {
      return "No family connected";
    }

    return familyMembers
      .map(
        (family) =>
          `${family.name} (${family.relationship || "Family Member"})`
      )
      .join(", ");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="admin" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Elderly Members"
          subtitle="Manage elderly profiles, connected family members and caregivers"
          userName="Administrator"
          userRole="Platform Administrator"
          avatar="/images/avatar-3.svg"
        />

        <main className="p-4 sm:p-8 space-y-7">

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <StatCard
              title="Total Elderly Members"
              value={stats.totalElderly}
              subtitle="Registered elderly profiles"
              icon={<UserCheck className="w-6 h-6" />}
            />

            <StatCard
              title="Caregiver Matched"
              value={stats.caregiverMatched}
              subtitle="With accepted caregiver requests"
              icon={<CheckCircle2 className="w-6 h-6" />}
            />

            <StatCard
              title="Family-Linked Profiles"
              value={stats.familyLinked}
              subtitle="With accepted family connections"
              icon={<Users className="w-6 h-6" />}
            />
          </div>

          {/* Elderly Registry */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Elderly Member Care Registry
                </h2>

                <p className="text-xs text-slate-500 mt-0.5">
                  Live elderly profiles from MongoDB
                </p>
              </div>

              <button
                onClick={fetchElderlyMembers}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#14532D] text-white text-xs font-bold hover:bg-emerald-800"
              >
                <RefreshCw size={15} />
                Refresh
              </button>
            </div>

            {loading && (
              <div className="py-12 text-center text-slate-500">
                Loading elderly members...
              </div>
            )}

            {!loading && error && (
              <div className="p-5 rounded-xl bg-red-50 text-red-700 text-sm">
                {error}

                <button
                  onClick={fetchElderlyMembers}
                  className="block mt-3 font-bold underline"
                >
                  Try again
                </button>
              </div>
            )}

            {!loading && !error && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">

                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 pr-4">Elderly Profile</th>
                      <th className="py-3.5 pr-4">Family Code</th>
                      <th className="py-3.5 pr-4">Assigned Caregiver</th>
                      <th className="py-3.5 pr-4">Connected Family</th>
                      <th className="py-3.5 pr-4">Phone</th>
                      <th className="py-3.5">Care Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 text-sm">

                    {elderlyMembers.length > 0 ? (
                      elderlyMembers.map((member) => (
                        <tr
                          key={member._id}
                          className="hover:bg-slate-50/70"
                        >
                          {/* Elderly Profile */}
                          <td className="py-4 pr-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#14532D] flex items-center justify-center font-bold">
                                {member.fullName
                                  ?.charAt(0)
                                  ?.toUpperCase() || "E"}
                              </div>

                              <div>
                                <p className="font-bold text-slate-900">
                                  {member.fullName}
                                </p>

                                <p className="text-xs text-slate-500">
                                  Age {member.age} • {member.gender}
                                </p>

                                <p className="text-xs text-slate-400">
                                  {member.address}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Connection Code */}
                          <td className="py-4 pr-4 font-mono text-xs font-bold text-[#14532D]">
                            {member.connectionCode || "Not available"}
                          </td>

                          {/* Caregiver */}
                          <td className="py-4 pr-4 text-slate-700">
                            {formatCaregiver(member.caregivers)}
                          </td>

                          {/* Family */}
                          <td className="py-4 pr-4">
                            <p className="font-semibold text-slate-700">
                              {formatFamily(member.familyMembers)}
                            </p>

                            <p className="text-xs text-slate-500 mt-1">
                              {member.familyCount} connected
                            </p>
                          </td>

                          {/* Phone */}
                          <td className="py-4 pr-4 text-slate-600">
                            {member.phone || "Not available"}
                          </td>

                          {/* Care Status */}
                          <td className="py-4">
                            {member.caregiverCount > 0 ? (
                              <span className="px-3 py-1 rounded-full bg-emerald-50 text-[#059669] text-xs font-bold border border-emerald-200">
                                Active Care
                              </span>
                            ) : (
                              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">
                                No Caregiver
                              </span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="6"
                          className="py-12 text-center text-slate-500"
                        >
                          No elderly members registered yet.
                        </td>
                      </tr>
                    )}

                  </tbody>
                </table>
              </div>
            )}

            {!loading && !error && (
              <p className="text-xs text-slate-500 mt-5">
                Showing {elderlyMembers.length} elderly members.
              </p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
