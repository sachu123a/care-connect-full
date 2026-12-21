
import { useEffect, useState } from "react";
import {
  HeartHandshake,
  Users,
  CheckCircle2,
  Clock,
  XCircle,
  Phone,
  Mail,
  Award,
  RefreshCw,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import StatCard from "../../Components/StatCard";

import { getAllCaregiversAPI } from "../../Services/AllApi";

export default function AdminCaregivers() {
  const [caregivers, setCaregivers] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCaregivers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllCaregiversAPI();
      setCaregivers(response.data.caregivers || []);
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message || "Unable to load caregivers"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaregivers();
  }, []);

  const total = caregivers.length;
  const pending = caregivers.filter((c) => c.status === "pending").length;
  const approved = caregivers.filter((c) => c.status === "approved").length;
  const rejected = caregivers.filter((c) => c.status === "rejected").length;

  const filteredCaregivers =
    filter === "all"
      ? caregivers
      : caregivers.filter((c) => c.status === filter);

  const getStatusStyle = (status) => {
    if (status === "approved") {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }

    if (status === "rejected") {
      return "bg-rose-50 text-rose-700 border-rose-200";
    }

    return "bg-amber-50 text-amber-700 border-amber-200";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="admin" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Caregivers"
          subtitle="View and manage registered caregiver profiles"
          userName="CareConnect Admin"
          userRole="Platform Administrator"
          avatar="/images/avatar-3.svg"
        />

        <main className="p-4 sm:p-8 space-y-7">

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <StatCard
              title="Total Caregivers"
              value={total.toString()}
              subtitle="Registered caregivers"
              icon={<Users className="w-6 h-6" />}
            />

            <StatCard
              title="Approved"
              value={approved.toString()}
              subtitle="Active caregivers"
              icon={<CheckCircle2 className="w-6 h-6" />}
            />

            <StatCard
              title="Pending"
              value={pending.toString()}
              subtitle="Awaiting review"
              icon={<Clock className="w-6 h-6" />}
            />

            <StatCard
              title="Rejected"
              value={rejected.toString()}
              subtitle="Rejected applications"
              icon={<XCircle className="w-6 h-6" />}
            />
          </div>

          {/* Caregiver Directory */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Caregiver Directory
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  All caregiver profiles registered on CareConnect
                </p>
              </div>

              <button
                onClick={fetchCaregivers}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { label: "All", value: "all", count: total },
                { label: "Approved", value: "approved", count: approved },
                { label: "Pending", value: "pending", count: pending },
                { label: "Rejected", value: "rejected", count: rejected },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setFilter(item.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                    filter === item.value
                      ? "bg-[#14532D] text-white border-[#14532D]"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {item.label} ({item.count})
                </button>
              ))}
            </div>

            {/* Content */}
            {loading ? (
              <div className="py-16 text-center text-slate-500">
                Loading caregivers...
              </div>
            ) : error ? (
              <div className="py-10 text-center">
                <p className="text-rose-600 mb-4">{error}</p>
                <button
                  onClick={fetchCaregivers}
                  className="px-5 py-2 rounded-xl bg-[#14532D] text-white"
                >
                  Try Again
                </button>
              </div>
            ) : filteredCaregivers.length === 0 ? (
              <div className="py-16 text-center">
                <HeartHandshake
                  className="mx-auto text-slate-300 mb-3"
                  size={40}
                />
                <h3 className="font-bold text-slate-700">
                  No caregivers found
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  No caregivers are available in this category.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-4 pr-4">Caregiver</th>
                      <th className="py-4 pr-4">Contact</th>
                      <th className="py-4 pr-4">Qualification</th>
                      <th className="py-4 pr-4">Experience</th>
                      <th className="py-4 pr-4">Joined On</th>
                      <th className="py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredCaregivers.map((caregiver) => (
                      <tr key={caregiver._id} className="hover:bg-slate-50">

                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                              <HeartHandshake size={20} />
                            </div>

                            <div>
                              <p className="font-bold text-slate-900">
                                {caregiver.fullName}
                              </p>
                              <p className="text-xs text-slate-500">
                                Caregiver
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 pr-4">
                          <p className="flex items-center gap-2 text-xs text-slate-600 mb-2">
                            <Mail size={14} className="text-[#059669]" />
                            {caregiver.email}
                          </p>
                          <p className="flex items-center gap-2 text-xs text-slate-600">
                            <Phone size={14} className="text-[#059669]" />
                            {caregiver.phone}
                          </p>
                        </td>

                        <td className="py-4 pr-4 text-slate-700">
                          <span className="flex items-center gap-2">
                            <Award size={15} className="text-[#059669]" />
                            {caregiver.qualification || "Not provided"}
                          </span>
                        </td>

                        <td className="py-4 pr-4 text-slate-600">
                          {caregiver.experience || 0} Years
                        </td>

                        <td className="py-4 pr-4 text-slate-500">
                          {caregiver.createdAt
                            ? new Date(caregiver.createdAt).toLocaleDateString()
                            : "—"}
                        </td>

                        <td className="py-4">
                          <span
                            className={`px-3 py-1 rounded-full border text-xs font-bold capitalize ${getStatusStyle(caregiver.status)}`}
                          >
                            {caregiver.status || "pending"}
                          </span>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
