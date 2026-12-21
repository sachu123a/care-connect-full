
import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  CheckCircle2,
  UserCheck,
  ClipboardList,
  LoaderCircle,
  MapPin,
  Pill,
  XCircle,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

import { getMyElderlySchedulesAPI } from "../../Services/AllApi";

export default function ElderlyCareSchedule() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getMyElderlySchedulesAPI();

      setSchedules(response.data?.schedules || []);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        "Unable to load your care schedules."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    if (status === "completed") {
      return "bg-green-100 text-green-700";
    }

    if (status === "cancelled") {
      return "bg-red-100 text-red-700";
    }

    return "bg-blue-100 text-blue-700";
  };

  const scheduledCount = schedules.filter(
    (item) => item.status === "scheduled"
  ).length;

  const completedCount = schedules.filter(
    (item) => item.status === "completed"
  ).length;

  const cancelledCount = schedules.filter(
    (item) => item.status === "cancelled"
  ).length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="elderly" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          large={true}
          title="My Daily Care Schedule"
          subtitle="View your caregiver visits and daily care activities"
        />

        <main className="p-4 sm:p-8 space-y-8">

          {/* Heading */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#103b2d]">
              My Care Schedule
            </h1>
            <p className="text-gray-500 mt-2">
              Your caregiver's scheduled visits and care instructions.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <p className="text-gray-500">Scheduled</p>
                <Calendar className="text-blue-500" />
              </div>
              <h2 className="text-3xl font-bold text-[#103b2d] mt-3">
                {scheduledCount}
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <p className="text-gray-500">Completed</p>
                <CheckCircle2 className="text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-[#103b2d] mt-3">
                {completedCount}
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <p className="text-gray-500">Cancelled</p>
                <XCircle className="text-red-500" />
              </div>
              <h2 className="text-3xl font-bold text-[#103b2d] mt-3">
                {cancelledCount}
              </h2>
            </div>

          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
              {error}
            </div>
          )}

          {/* Caregiver Visits */}
          <section className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#16a675] flex items-center justify-center">
                <UserCheck className="w-6 h-6" />
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#103b2d]">
                  Caregiver Visits
                </h2>
                <p className="text-sm text-gray-500">
                  Visits scheduled for you by your caregiver.
                </p>
              </div>
            </div>

            {loading ? (
              <div className="py-12 text-center">
                <LoaderCircle
                  className="animate-spin mx-auto text-[#16a675]"
                  size={35}
                />
                <p className="text-gray-500 mt-3">
                  Loading your schedules...
                </p>
              </div>
            ) : schedules.length === 0 ? (
              <div className="py-12 text-center">
                <Calendar size={45} className="mx-auto text-gray-300" />

                <h3 className="text-lg font-bold text-gray-700 mt-4">
                  No care schedules yet
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Your caregiver's scheduled visits will appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                {schedules.map((schedule) => (
                  <div
                    key={schedule._id}
                    className="rounded-2xl border border-gray-200 p-5 hover:shadow-md transition"
                  >

                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <h3 className="text-lg font-extrabold text-[#103b2d]">
                          {schedule.activity}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {schedule.caregiverId?.fullName || "Your caregiver"}
                        </p>
                      </div>

                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize ${getStatusStyle(schedule.status)}`}>
                        {schedule.status}
                      </span>
                    </div>

                    <div className="space-y-3 mt-5 text-sm text-gray-600">

                      <div className="flex items-center gap-3">
                        <Calendar size={18} className="text-[#16a675]" />
                        {formatDate(schedule.date)}
                      </div>

                      <div className="flex items-center gap-3">
                        <Clock size={18} className="text-[#16a675]" />
                        {schedule.startTime}
                        {schedule.endTime && ` - ${schedule.endTime}`}
                      </div>

                      {schedule.caregiverId?.phone && (
                        <div className="flex items-center gap-3">
                          <UserCheck size={18} className="text-[#16a675]" />
                          {schedule.caregiverId.phone}
                        </div>
                      )}

                    </div>

                    {schedule.notes && (
                      <div className="bg-emerald-50 rounded-xl p-4 mt-5">
                        <p className="text-xs font-bold text-[#14532D] mb-1">
                          CARE INSTRUCTIONS
                        </p>

                        <p className="text-sm text-gray-700">
                          {schedule.notes}
                        </p>
                      </div>
                    )}

                  </div>
                ))}

              </div>
            )}
          </section>

          {/* Medication information */}
          <section className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#16a675] flex items-center justify-center">
                <Pill size={24} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-[#103b2d]">
                  Medication Reminders
                </h2>
                <p className="text-sm text-gray-500">
                  Medication reminders will be available when medication
                  management is connected.
                </p>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
