
import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  CheckCircle2,
  MapPin,
  Plus,
  ClipboardList,
  LoaderCircle,
  XCircle,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

import {
  getCaregiverRequestsAPI,
  createScheduleAPI,
  getMySchedulesAPI,
  updateScheduleStatusAPI,
} from "../../Services/AllApi";

export default function CaregiverCareSchedule() {
  const [elderlyList, setElderlyList] = useState([]);
  const [schedules, setSchedules] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    elderlyId: "",
    activity: "",
    date: "",
    startTime: "",
    endTime: "",
    notes: "",
  });

  useEffect(() => {
    fetchPageData();
  }, []);

  const fetchPageData = async () => {
    setLoading(true);
    setError("");

    try {
      const [requestRes, scheduleRes] = await Promise.all([
        getCaregiverRequestsAPI(),
        getMySchedulesAPI(),
      ]);

      const requests =
        requestRes.data?.requests ||
        requestRes.data?.careRequests ||
        [];

      const acceptedElderly = requests
        .filter((request) => request.status === "accepted")
        .map((request) => request.elderlyId)
        .filter(Boolean);

      const uniqueElderly = [
        ...new Map(
          acceptedElderly.map((person) => [person._id, person])
        ).values(),
      ];

      setElderlyList(uniqueElderly);

      const scheduleData =
        scheduleRes.data?.schedules || [];

      setSchedules(scheduleData);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Unable to load schedule details."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCreateSchedule = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await createScheduleAPI(formData);

      if (response.status === 201 || response.status === 200) {
        setSuccess("Care schedule created successfully!");

        setFormData({
          elderlyId: "",
          activity: "",
          date: "",
          startTime: "",
          endTime: "",
          notes: "",
        });

        await fetchPageData();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create schedule."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    setError("");
    setSuccess("");

    try {
      await updateScheduleStatusAPI(id, status);

      setSuccess(
        status === "completed"
          ? "Schedule marked as completed."
          : "Schedule cancelled successfully."
      );

      await fetchPageData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update schedule."
      );
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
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

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="caregiver" />

      <div className="flex-1 min-w-0">
        <DashboardHeader
          title="Care Schedule"
          subtitle="Create and manage your elderly care visits"
        />

        <main className="p-4 md:p-8 space-y-8">

          {/* Page Heading */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#103b2d]">
              My Care Schedule
            </h1>
            <p className="text-gray-500 mt-2">
              Organize and manage your scheduled care activities.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <p className="text-gray-500">Total Schedules</p>
                <Calendar className="text-[#16a675]" />
              </div>
              <h2 className="text-3xl font-bold text-[#103b2d] mt-3">
                {schedules.length}
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <p className="text-gray-500">Scheduled</p>
                <Clock className="text-blue-500" />
              </div>
              <h2 className="text-3xl font-bold text-[#103b2d] mt-3">
                {schedules.filter((s) => s.status === "scheduled").length}
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <p className="text-gray-500">Completed</p>
                <CheckCircle2 className="text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-[#103b2d] mt-3">
                {schedules.filter((s) => s.status === "completed").length}
              </h2>
            </div>

          </div>

          {/* Messages */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">
              {success}
            </div>
          )}

          {/* Create Schedule Form */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">

            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-100 p-3 rounded-xl">
                <Plus className="text-[#16a675]" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#103b2d]">
                  Create New Schedule
                </h2>
                <p className="text-sm text-gray-500">
                  Add a care visit for an accepted elderly connection.
                </p>
              </div>
            </div>

            <form onSubmit={handleCreateSchedule} className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Elderly Person
                </label>

                <select
                  name="elderlyId"
                  value={formData.elderlyId}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#16a675]"
                >
                  <option value="">Choose elderly person</option>

                  {elderlyList.map((person) => (
                    <option key={person._id} value={person._id}>
                      {person.fullName}
                    </option>
                  ))}
                </select>

                {elderlyList.length === 0 && !loading && (
                  <p className="text-sm text-orange-600 mt-2">
                    No accepted elderly connections available yet.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Care Activity
                </label>

                <input
                  type="text"
                  name="activity"
                  value={formData.activity}
                  onChange={handleChange}
                  placeholder="Example: Morning health check"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#16a675]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#16a675]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Start Time
                  </label>

                  <input
                    type="time"
                    name="startTime"
                    value={formData.startTime}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#16a675]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    End Time
                  </label>

                  <input
                    type="time"
                    name="endTime"
                    value={formData.endTime}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#16a675]"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Care Instructions / Notes
                </label>

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Add any instructions for this visit..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#16a675] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={saving || elderlyList.length === 0}
                className="bg-[#103b2d] hover:bg-[#16a675] disabled:opacity-50 text-white px-7 py-3 rounded-xl font-semibold transition flex items-center gap-2"
              >
                {saving ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Plus size={18} />
                    Create Schedule
                  </>
                )}
              </button>

            </form>
          </section>

          {/* Saved Schedules */}
          <section className="space-y-5">

            <div className="flex items-center gap-3">
              <ClipboardList className="text-[#16a675]" size={25} />
              <h2 className="text-xl font-bold text-[#103b2d]">
                My Scheduled Visits
              </h2>
            </div>

            {loading ? (
              <div className="bg-white rounded-2xl p-10 text-center">
                <LoaderCircle className="animate-spin mx-auto text-[#16a675]" size={32} />
                <p className="text-gray-500 mt-3">Loading schedules...</p>
              </div>
            ) : schedules.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center border border-gray-100">
                <Calendar size={40} className="mx-auto text-gray-300" />
                <h3 className="font-semibold text-gray-700 mt-4">
                  No schedules created yet
                </h3>
                <p className="text-gray-500 text-sm mt-2">
                  Create your first care schedule using the form above.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {schedules.map((schedule) => (
                  <div
                    key={schedule._id}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                  >

                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-[#103b2d]">
                          {schedule.activity}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {schedule.elderlyId?.fullName || "Elderly person"}
                        </p>
                      </div>

                      <span className={`text-xs font-semibold px-3 py-1.5 rounded-full capitalize ${getStatusStyle(schedule.status)}`}>
                        {schedule.status}
                      </span>
                    </div>

                    <div className="space-y-3 mt-5 text-sm text-gray-600">

                      <div className="flex items-center gap-3">
                        <Calendar size={17} className="text-[#16a675]" />
                        {formatDate(schedule.date)}
                      </div>

                      <div className="flex items-center gap-3">
                        <Clock size={17} className="text-[#16a675]" />
                        {schedule.startTime}
                        {schedule.endTime && ` - ${schedule.endTime}`}
                      </div>

                      {schedule.elderlyId?.address && (
                        <div className="flex items-start gap-3">
                          <MapPin size={17} className="text-[#16a675] shrink-0" />
                          {schedule.elderlyId.address}
                        </div>
                      )}

                    </div>

                    {schedule.notes && (
                      <div className="bg-gray-50 rounded-xl p-4 mt-5">
                        <p className="text-xs font-semibold text-gray-500 mb-1">
                          CARE NOTES
                        </p>
                        <p className="text-sm text-gray-700">
                          {schedule.notes}
                        </p>
                      </div>
                    )}

                    {schedule.status === "scheduled" && (
                      <div className="flex flex-wrap gap-3 mt-5">

                        <button
                          onClick={() =>
                            handleStatusUpdate(schedule._id, "completed")
                          }
                          className="flex-1 bg-green-50 hover:bg-green-100 text-green-700 font-semibold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 size={17} />
                          Completed
                        </button>

                        <button
                          onClick={() =>
                            handleStatusUpdate(schedule._id, "cancelled")
                          }
                          className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2"
                        >
                          <XCircle size={17} />
                          Cancel
                        </button>

                      </div>
                    )}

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
