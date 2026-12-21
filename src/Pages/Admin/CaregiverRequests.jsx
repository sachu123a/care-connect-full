
import { useEffect, useState } from "react";
import {
  FileCheck2,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Check,
  X,
  Phone,
  Mail,
  Award,
  MapPin,
  BriefcaseBusiness,
  RefreshCw,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import StatCard from "../../Components/StatCard";

import {
  getAllCaregiversAPI,
  updateCaregiverStatusAPI,
} from "../../Services/AllApi";

export default function AdminCaregiverRequests() {
  const [caregivers, setCaregivers] = useState([]);
  const [selectedCaregiver, setSelectedCaregiver] = useState(null);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState("");

  // Fetch caregiver applications from MongoDB
  const fetchCaregivers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllCaregiversAPI();
      const data = response.data.caregivers || [];

      setCaregivers(data);

      if (data.length > 0) {
        setSelectedCaregiver(data[0]);
      } else {
        setSelectedCaregiver(null);
      }
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message ||
          "Unable to fetch caregiver applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaregivers();
  }, []);

  // Approve or reject caregiver
  const handleStatusUpdate = async (id, status) => {
    const action = status === "approved" ? "approve" : "reject";

    if (!window.confirm(`Are you sure you want to ${action} this caregiver?`)) {
      return;
    }

    try {
      setLoadingId(id);

      const response = await updateCaregiverStatusAPI(id, status);
      const updatedCaregiver = response.data.caregiver;

      setCaregivers((previous) =>
        previous.map((caregiver) =>
          caregiver._id === id ? updatedCaregiver : caregiver
        )
      );

      setSelectedCaregiver((previous) =>
        previous?._id === id ? updatedCaregiver : previous
      );

      alert(response.data.message);
    } catch (err) {
      console.log(err);
      alert(
        err.response?.data?.message ||
          "Unable to update caregiver status."
      );
    } finally {
      setLoadingId(null);
    }
  };

  // Filter applications
  const filteredCaregivers =
    filter === "all"
      ? caregivers
      : caregivers.filter((caregiver) => caregiver.status === filter);

  const total = caregivers.length;
  const pending = caregivers.filter(
    (caregiver) => caregiver.status === "pending"
  ).length;
  const approved = caregivers.filter(
    (caregiver) => caregiver.status === "approved"
  ).length;
  const rejected = caregivers.filter(
    (caregiver) => caregiver.status === "rejected"
  ).length;

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyle = (status) => {
    if (status === "approved") {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }

    if (status === "rejected") {
      return "bg-rose-50 text-rose-700 border-rose-200";
    }

    return "bg-amber-50 text-amber-800 border-amber-200";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="admin" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Caregiver Joining Requests"
          subtitle="Review incoming caregiver applications and manage approval requests"
          userName="Marcus Sterling"
          userRole="Platform Administrator"
          avatar="/images/avatar-3.svg"
        />

        <main className="p-4 sm:p-8 space-y-7">

          {/* Workflow */}
          <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-6 shadow-md">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-200 mb-3">
              Caregiver Joining Workflow
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs text-center">
              {[
                "1. Caregiver Registers",
                "2. Application Submitted",
                "3. Admin Reviews",
                "4. Verify Information",
                "5. Approve / Reject",
              ].map((step, index) => (
                <div
                  key={index}
                  className={`rounded-xl border p-3 font-semibold ${
                    index === 2
                      ? "bg-white text-[#14532D] border-white"
                      : "bg-white/10 border-white/20"
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              title="Total Applications"
              value={total}
              subtitle="Registered caregivers"
              icon={<FileCheck2 className="w-6 h-6" />}
            />

            <StatCard
              title="Pending Review"
              value={pending}
              badge="Action Needed"
              badgeClass="bg-amber-50 text-amber-700 border-amber-200"
              iconWrapClass="bg-amber-50 text-amber-600"
              subtitle="Awaiting approval"
              icon={<Clock className="w-6 h-6" />}
            />

            <StatCard
              title="Approved Caregivers"
              value={approved}
              badge="Approved"
              subtitle="Accepted applications"
              icon={<CheckCircle2 className="w-6 h-6" />}
            />

            <StatCard
              title="Rejected Applications"
              value={rejected}
              badgeClass="bg-rose-50 text-rose-700 border-rose-200"
              iconWrapClass="bg-rose-50 text-rose-600"
              subtitle="Rejected applications"
              icon={<XCircle className="w-6 h-6" />}
            />
          </div>

          {/* Applications Table */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Incoming Caregiver Applications
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Live applications fetched from the database
                </p>
              </div>

              <button
                onClick={fetchCaregivers}
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-200 text-[#14532D] text-sm font-semibold hover:bg-emerald-50"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-5">
              {[
                { value: "all", label: `All (${total})` },
                { value: "pending", label: `Pending (${pending})` },
                { value: "approved", label: `Approved (${approved})` },
                { value: "rejected", label: `Rejected (${rejected})` },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setFilter(item.value)}
                  type="button"
                  className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                    filter === item.value
                      ? "bg-emerald-50 text-[#14532D] border-emerald-300"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="py-12 text-center text-slate-500">
                Loading caregiver applications...
              </div>
            ) : error ? (
              <div className="py-10 text-center">
                <p className="text-rose-600 font-semibold">{error}</p>
                <button
                  onClick={fetchCaregivers}
                  className="mt-3 text-sm font-bold text-[#059669]"
                >
                  Try Again
                </button>
              </div>
            ) : filteredCaregivers.length === 0 ? (
              <div className="py-12 text-center">
                <FileCheck2 className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                <p className="font-semibold text-slate-700">
                  No caregiver applications found
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  There are no applications in this category.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 pr-4">Applicant</th>
                      <th className="py-3.5 pr-4">Contact</th>
                      <th className="py-3.5 pr-4">Qualification</th>
                      <th className="py-3.5 pr-4">Experience</th>
                      <th className="py-3.5 pr-4">Applied On</th>
                      <th className="py-3.5 pr-4">Status</th>
                      <th className="py-3.5">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredCaregivers.map((caregiver) => (
                      <tr
                        key={caregiver._id}
                        className={`hover:bg-slate-50/70 ${
                          selectedCaregiver?._id === caregiver._id
                            ? "bg-emerald-50/40"
                            : ""
                        }`}
                      >
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#14532D] flex items-center justify-center font-bold">
                              {caregiver.fullName?.charAt(0)?.toUpperCase() || "C"}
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

                        <td className="py-4 pr-4 text-xs text-slate-600 space-y-1">
                          <p className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-[#059669]" />
                            {caregiver.email}
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-[#059669]" />
                            {caregiver.phone}
                          </p>
                        </td>

                        <td className="py-4 pr-4 text-slate-700">
                          {caregiver.qualification || "Not provided"}
                        </td>

                        <td className="py-4 pr-4 text-slate-700">
                          {caregiver.experience || 0} Years
                        </td>

                        <td className="py-4 pr-4 text-slate-500">
                          {formatDate(caregiver.createdAt)}
                        </td>

                        <td className="py-4 pr-4">
                          <span
                            className={`px-3 py-1 rounded-full border text-xs font-bold capitalize ${statusStyle(
                              caregiver.status
                            )}`}
                          >
                            {caregiver.status}
                          </span>
                        </td>

                        <td className="py-4">
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedCaregiver(caregiver)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              View
                            </button>

                            {caregiver.status === "pending" && (
                              <>
                                <button
                                  type="button"
                                  disabled={loadingId === caregiver._id}
                                  onClick={() =>
                                    handleStatusUpdate(caregiver._id, "approved")
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#059669] text-white text-xs font-bold hover:bg-[#14532D] disabled:opacity-50"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  Approve
                                </button>

                                <button
                                  type="button"
                                  disabled={loadingId === caregiver._id}
                                  onClick={() =>
                                    handleStatusUpdate(caregiver._id, "rejected")
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold hover:bg-rose-100 disabled:opacity-50"
                                >
                                  <X className="w-3.5 h-3.5" />
                                  Reject
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Selected Application Details */}
          {selectedCaregiver && (
            <div className="bg-white rounded-2xl border border-emerald-200/80 p-6 sm:p-7 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-[#14532D] flex items-center justify-center text-2xl font-bold">
                    {selectedCaregiver.fullName?.charAt(0)?.toUpperCase() || "C"}
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                      Selected Application
                    </span>

                    <h3 className="text-xl font-bold text-slate-900">
                      {selectedCaregiver.fullName}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1">
                      Submitted {formatDate(selectedCaregiver.createdAt)}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-3 py-1.5 rounded-full border text-xs font-bold capitalize ${statusStyle(
                    selectedCaregiver.status
                  )}`}
                >
                  {selectedCaregiver.status}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#14532D]">
                    Contact Information
                  </p>

                  <p className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-4 h-4 text-[#059669]" />
                    {selectedCaregiver.email}
                  </p>

                  <p className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-4 h-4 text-[#059669]" />
                    {selectedCaregiver.phone}
                  </p>

                  <p className="flex items-center gap-2 text-slate-700">
                    <MapPin className="w-4 h-4 text-[#059669]" />
                    {selectedCaregiver.address || "Address not provided"}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/70 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#14532D]">
                    Qualification & Experience
                  </p>

                  <p className="flex items-center gap-2 text-slate-700">
                    <Award className="w-4 h-4 text-[#059669]" />
                    {selectedCaregiver.qualification || "Not provided"}
                  </p>

                  <p className="flex items-center gap-2 text-slate-700">
                    <BriefcaseBusiness className="w-4 h-4 text-[#059669]" />
                    {selectedCaregiver.experience || 0} Years Experience
                  </p>
                </div>
              </div>

              {selectedCaregiver.status === "pending" && (
                <div className="flex flex-wrap gap-3 mt-6">
                  <button
                    type="button"
                    disabled={loadingId === selectedCaregiver._id}
                    onClick={() =>
                      handleStatusUpdate(selectedCaregiver._id, "approved")
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#059669] text-white text-sm font-bold hover:bg-[#14532D] disabled:opacity-50"
                  >
                    <Check className="w-4 h-4" />
                    Approve Application
                  </button>

                  <button
                    type="button"
                    disabled={loadingId === selectedCaregiver._id}
                    onClick={() =>
                      handleStatusUpdate(selectedCaregiver._id, "rejected")
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-sm font-bold hover:bg-rose-100 disabled:opacity-50"
                  >
                    <X className="w-4 h-4" />
                    Reject Application
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
