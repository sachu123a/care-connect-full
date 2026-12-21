
import { useEffect, useState } from "react";
import {
  CalendarClock,
  Home,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Clock,
  UserRound,
  Phone,
  MapPin,
  LoaderCircle,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import StatCard from "../../Components/StatCard";

import { getAllAdminSchedulesAPI } from "../../Services/AllApi";

export default function AdminAppointments() {
  const [schedules, setSchedules] = useState([]);
  const [stats, setStats] = useState({
    totalSchedules: 0,
    scheduledSchedules: 0,
    completedSchedules: 0,
    cancelledSchedules: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllAdminSchedulesAPI();

      setSchedules(response.data.schedules || []);
      setStats(
        response.data.stats || {
          totalSchedules: 0,
          scheduledSchedules: 0,
          completedSchedules: 0,
          cancelledSchedules: 0,
        }
      );
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message ||
        "Unable to fetch caregiver schedules"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  const filteredSchedules =
    filter === "all"
      ? schedules
      : schedules.filter((item) => item.status === filter);

  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    if (status === "completed") {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }

    if (status === "cancelled") {
      return "bg-red-50 text-red-700 border-red-200";
    }

    return "bg-blue-50 text-blue-700 border-blue-200";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="admin" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Appointments Overview"
          subtitle="Monitor caregiver home visits and their completion status"
          userName="Administrator"
          userRole="Platform Administrator"
          avatar="/images/avatar-3.svg"
        />

        <main className="p-4 sm:p-8 space-y-8">

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              title="Total Schedules"
              value={stats.totalSchedules}
              subtitle="All caregiver visits"
              icon={<CalendarClock className="w-6 h-6" />}
            />

            <StatCard
              title="Scheduled Visits"
              value={stats.scheduledSchedules}
              subtitle="Pending or upcoming visits"
              icon={<Home className="w-6 h-6" />}
            />

            <StatCard
              title="Completed Visits"
              value={stats.completedSchedules}
              subtitle="Successfully completed"
              icon={<CheckCircle2 className="w-6 h-6" />}
            />

            <StatCard
              title="Cancelled Visits"
              value={stats.cancelledSchedules}
              subtitle="Cancelled schedules"
              icon={<XCircle className="w-6 h-6" />}
            />
          </div>

          {/* Schedule List */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

            <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Caregiver Home Visits
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  All schedules created by approved caregivers
                </p>
              </div>

              <button
                onClick={fetchSchedules}
                disabled={loading}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </button>
            </div>

            {/* Filters */}
            <div className="p-5 flex flex-wrap gap-2 border-b border-slate-100">
              {[
                { label: "All", value: "all" },
                { label: "Scheduled", value: "scheduled" },
                { label: "Completed", value: "completed" },
                { label: "Cancelled", value: "cancelled" },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setFilter(item.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    filter === item.value
                      ? "bg-[#14532D] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Loading */}
            {loading && (
              <div className="py-16 flex flex-col items-center gap-3 text-slate-500">
                <LoaderCircle className="w-8 h-8 animate-spin text-emerald-600" />
                <p>Loading caregiver schedules...</p>
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="p-8 text-center">
                <p className="text-red-600 mb-4">{error}</p>
                <button
                  onClick={fetchSchedules}
                  className="px-5 py-2 bg-[#14532D] text-white rounded-lg"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Empty */}
            {!loading && !error && filteredSchedules.length === 0 && (
              <div className="py-16 text-center">
                <CalendarClock className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                <h3 className="font-semibold text-slate-700">
                  No schedules found
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  No caregiver visits available for this filter.
                </p>
              </div>
            )}

            {/* Schedule Cards */}
            {!loading && !error && filteredSchedules.length > 0 && (
              <div className="p-5 sm:p-6 grid grid-cols-1 xl:grid-cols-2 gap-5">
                {filteredSchedules.map((item) => (
                  <div
                    key={item._id}
                    className="border border-slate-200 rounded-2xl p-5 hover:shadow-md transition bg-white"
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                          <Home className="w-5 h-5 text-emerald-700" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs text-slate-500">
                            Caregiver Visit
                          </p>
                          <h3 className="font-bold text-slate-900 truncate">
                            {item.activity || "Caregiver visit"}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold border capitalize ${getStatusStyle(item.status)}`}
                      >
                        {item.status || "scheduled"}
                      </span>
                    </div>

                    <div className="space-y-3 text-sm">

                      <div className="flex items-center gap-3 text-slate-600">
                        <UserRound className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>
                          Elderly:{" "}
                          <strong className="text-slate-900">
                            {item.elderlyId?.fullName || "Not available"}
                          </strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-slate-600">
                        <UserRound className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>
                          Caregiver:{" "}
                          <strong className="text-slate-900">
                            {item.caregiverId?.fullName || "Not available"}
                          </strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-slate-600">
                        <CalendarClock className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>{formatDate(item.date)}</span>
                      </div>

                      <div className="flex items-center gap-3 text-slate-600">
                        <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>
                          {item.startTime || "--"}
                          {item.endTime ? ` - ${item.endTime}` : ""}
                        </span>
                      </div>

                      {item.elderlyId?.phone && (
                        <div className="flex items-center gap-3 text-slate-600">
                          <Phone className="w-4 h-4 text-emerald-700 shrink-0" />
                          <span>{item.elderlyId.phone}</span>
                        </div>
                      )}

                      {item.elderlyId?.address && (
                        <div className="flex items-start gap-3 text-slate-600">
                          <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{item.elderlyId.address}</span>
                        </div>
                      )}

                      {item.notes && (
                        <div className="mt-3 p-3 rounded-xl bg-slate-50 text-slate-600">
                          <p className="text-xs font-semibold text-slate-700 mb-1">
                            Notes
                          </p>
                          {item.notes}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

        </main>
      </div>
    </div>
  );
}
