
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  CalendarClock,
  HeartPulse,
  Users,
  Stethoscope,
  ClipboardList,
  Clock,
  Activity,
  Link2,
  CalendarPlus,
  Sparkles,
  KeyRound,
  UserRound,
  MapPin,
  Droplets,
  Copy,
  LoaderCircle,
  UserCheck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

import {
  getMyElderlyProfileAPI,
  getMyElderlyCareRequestsAPI,
  getMyElderlySchedulesAPI,
  getMyFamilyConnectionRequestsAPI,
  updateFamilyConnectionStatusAPI,
} from "../../Services/AllApi";

export default function ElderlyDashboard() {
  const [elderly, setElderly] = useState(null);
  const [caregivers, setCaregivers] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [familyRequests, setFamilyRequests] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Fetch all dashboard information
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        profileRes,
        requestRes,
        scheduleRes,
        familyRequestRes,
      ] = await Promise.all([
        getMyElderlyProfileAPI(),
        getMyElderlyCareRequestsAPI(),
        getMyElderlySchedulesAPI(),
        getMyFamilyConnectionRequestsAPI(),
      ]);

      setElderly(profileRes.data.elderly);

      const requests = requestRes.data?.requests || [];

      const acceptedCaregivers = requests
        .filter(
          (request) =>
            request.status === "accepted" &&
            request.caregiverId
        )
        .map((request) => request.caregiverId);

      const uniqueCaregivers = [
        ...new Map(
          acceptedCaregivers.map((person) => [
            person._id,
            person,
          ])
        ).values(),
      ];

      setCaregivers(uniqueCaregivers);
      setSchedules(scheduleRes.data?.schedules || []);

      setFamilyRequests(
        familyRequestRes.data?.requests || []
      );

    } catch (err) {
      console.log(err);

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard information."
      );
    } finally {
      setLoading(false);
    }
  };

  // Accept or reject family connection request
  const handleFamilyRequest = async (id, status) => {
    try {
      setActionId(id);
      setActionMessage("");
      setActionError("");

      const result = await updateFamilyConnectionStatusAPI(
        id,
        status
      );

      if (result.status === 200) {
        setFamilyRequests((prev) =>
          prev.map((request) =>
            request._id === id
              ? { ...request, status }
              : request
          )
        );

        setActionMessage(
          result.data.message ||
            `Family request ${status} successfully.`
        );
      }
    } catch (err) {
      console.log(err);

      setActionError(
        err.response?.data?.message ||
          "Unable to update family request."
      );
    } finally {
      setActionId("");
    }
  };

  const showValue = (value) => {
    return value || "Not added yet";
  };

  const connectionCode =
    elderly?.connectionCode || "Not generated";

  const today = new Date();

  const todaySchedules = schedules.filter((schedule) => {
    const scheduleDate = new Date(schedule.date);

    return (
      scheduleDate.getDate() === today.getDate() &&
      scheduleDate.getMonth() === today.getMonth() &&
      scheduleDate.getFullYear() === today.getFullYear()
    );
  });

  const upcomingSchedules = schedules.filter(
    (schedule) =>
      schedule.status === "scheduled" &&
      new Date(schedule.date) >=
        new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate()
        )
  );

  const pendingFamilyRequests = familyRequests.filter(
    (request) => request.status === "pending"
  );

  const acceptedFamilyRequests = familyRequests.filter(
    (request) => request.status === "accepted"
  );

  const copyConnectionCode = () => {
    if (elderly?.connectionCode) {
      navigator.clipboard.writeText(elderly.connectionCode);
      alert("Connection code copied!");
    }
  };

  const getStatusStyle = (status) => {
    if (status === "completed" || status === "accepted") {
      return "bg-green-100 text-green-700";
    }

    if (status === "cancelled" || status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-blue-100 text-blue-700";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="elderly" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          large={true}
          title={`Welcome, ${elderly?.fullName || "Elderly Member"}`}
          subtitle="Your personal care dashboard and family connection details"
          userName={elderly?.fullName || "Elderly Member"}
          userRole={`Elderly Member • Code: ${connectionCode}`}
          avatar={elderly?.profileImage || "/images/avatar-2.svg"}
        />

        <main className="p-4 sm:p-8 space-y-8">

          {/* Loading */}
          {loading && (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border">
              <LoaderCircle className="animate-spin w-10 h-10 text-emerald-500 mx-auto mb-4" />
              <p className="text-slate-600 font-semibold">
                Loading your dashboard...
              </p>
            </div>
          )}

          {/* Main Error */}
          {!loading && error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
              <p className="text-red-700 font-bold">{error}</p>
              <button
                onClick={fetchDashboardData}
                className="mt-3 px-5 py-2 bg-red-600 text-white rounded-lg font-semibold"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && elderly && (
            <>

              {/* Welcome Banner */}
              <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-7 sm:p-9 shadow-lg space-y-6">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-sm font-bold text-emerald-100">
                        <KeyRound className="w-4 h-4" />
                        Family Code: {connectionCode}
                      </span>

                      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-sm font-bold text-emerald-100">
                        <Link2 className="w-4 h-4" />
                        Family Connection
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold">
                      Welcome, {elderly.fullName}!
                    </h2>

                    <p className="text-base sm:text-lg text-emerald-50/95 max-w-2xl">
                      Your personal care information is available here.
                      Your family can connect with you using your unique
                      connection code.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 shrink-0">
                    <Link
                      to="/elderly/care-schedule"
                      className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-white/15 border-2 border-white/30 text-white font-extrabold hover:bg-white/25"
                    >
                      <ClipboardList className="w-5 h-5" />
                      Daily Schedule
                    </Link>

                    <Link
                      to="/elderly/emergency-doctors"
                      className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-white/15 border-2 border-white/30 text-white font-extrabold hover:bg-white/25"
                    >
                      <Stethoscope className="w-5 h-5" />
                      Emergency Doctors
                    </Link>
                  </div>
                </div>
              </div>

              {/* Family Connection Requests */}
              <div className="bg-white rounded-2xl border-2 border-slate-200/80 p-6 sm:p-7 shadow-sm">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                      <Users className="w-6 h-6 text-[#059669]" />
                      Family Connection Requests
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Review family members who want to connect with you.
                    </p>
                  </div>

                  <span className="px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-bold">
                    {pendingFamilyRequests.length} Pending
                  </span>
                </div>

                {actionMessage && (
                  <div className="mb-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold">
                    {actionMessage}
                  </div>
                )}

                {actionError && (
                  <div className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-semibold">
                    {actionError}
                  </div>
                )}

                {familyRequests.length === 0 ? (
                  <div className="p-7 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <p className="font-bold text-slate-700">
                      No family connection requests
                    </p>
                    <p className="text-sm text-slate-500 mt-2">
                      Requests sent by your family members will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {familyRequests.map((request) => {
                      const familyMember = request.familyId;

                      return (
                        <div
                          key={request._id}
                          className="p-5 rounded-xl border border-slate-200 bg-slate-50"
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                                <UserRound className="w-6 h-6 text-[#059669]" />
                              </div>

                              <div>
                                <h4 className="text-lg font-bold text-slate-900">
                                  {familyMember?.userName || "Family Member"}
                                </h4>

                                <p className="text-sm text-slate-500 mt-1">
                                  {familyMember?.email || "Email not available"}
                                </p>

                                <p className="text-sm text-slate-600 mt-2">
                                  Relationship:{" "}
                                  <span className="font-bold text-[#14532D]">
                                    {request.relationship || "Family Member"}
                                  </span>
                                </p>

                                <span
                                  className={`inline-flex mt-3 px-3 py-1 rounded-full text-xs font-bold capitalize ${getStatusStyle(request.status)}`}
                                >
                                  {request.status}
                                </span>
                              </div>
                            </div>

                            {request.status === "pending" ? (
                              <div className="flex flex-wrap gap-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleFamilyRequest(
                                      request._id,
                                      "accepted"
                                    )
                                  }
                                  disabled={actionId === request._id}
                                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#14532D] text-white font-bold hover:bg-[#103b2d] disabled:opacity-60"
                                >
                                  {actionId === request._id ? (
                                    <LoaderCircle className="w-5 h-5 animate-spin" />
                                  ) : (
                                    <CheckCircle2 className="w-5 h-5" />
                                  )}
                                  Approve
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleFamilyRequest(
                                      request._id,
                                      "rejected"
                                    )
                                  }
                                  disabled={actionId === request._id}
                                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-50 text-red-600 border border-red-200 font-bold hover:bg-red-100 disabled:opacity-60"
                                >
                                  <XCircle className="w-5 h-5" />
                                  Reject
                                </button>
                              </div>
                            ) : (
                              <p className="text-sm text-slate-500 font-semibold">
                                Request {request.status}
                              </p>
                            )}

                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {acceptedFamilyRequests.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <p className="text-sm font-semibold text-emerald-700">
                      {acceptedFamilyRequests.length} family member(s) connected successfully.
                    </p>
                  </div>
                )}

              </div>

              {/* Personal Information */}
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-4">
                  My Personal Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                  {[
                    {
                      title: "Full Name",
                      value: showValue(elderly.fullName),
                      Icon: UserRound,
                    },
                    {
                      title: "Age",
                      value: elderly.age
                        ? `${elderly.age} years`
                        : "Not added yet",
                      Icon: Activity,
                    },
                    {
                      title: "Gender",
                      value: showValue(elderly.gender),
                      Icon: Users,
                    },
                    {
                      title: "Blood Group",
                      value: showValue(elderly.bloodGroup),
                      Icon: Droplets,
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="bg-white rounded-2xl border-2 border-slate-200/80 p-6 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base font-bold text-slate-600">
                          {item.title}
                        </span>
                        <item.Icon className="w-6 h-6 text-[#059669]" />
                      </div>

                      <p className="text-xl font-extrabold text-slate-900 mt-3">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Health Information */}
              <div className="bg-white rounded-2xl border-2 border-slate-200/80 p-6 sm:p-7 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <HeartPulse className="w-7 h-7 text-[#059669]" />
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Health Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <p className="text-sm font-bold text-[#059669] mb-2">
                      Medical Conditions
                    </p>
                    <p className="text-base font-semibold text-slate-800">
                      {showValue(elderly.medicalConditions)}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <p className="text-sm font-bold text-[#059669] mb-2">
                      Emergency Contact
                    </p>
                    <p className="text-base font-semibold text-slate-800">
                      {showValue(elderly.emergencyContact)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-white rounded-2xl border-2 border-slate-200/80 p-6 sm:p-7 shadow-sm">
                <h3 className="text-xl font-extrabold text-slate-900 mb-5">
                  Contact Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex items-start gap-3">
                    <Phone className="w-6 h-6 text-[#059669] shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-slate-500">
                        Phone Number
                      </p>
                      <p className="text-base font-semibold text-slate-800">
                        {showValue(elderly.phone)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-[#059669] shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-slate-500">
                        Address
                      </p>
                      <p className="text-base font-semibold text-slate-800">
                        {showValue(elderly.address)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="w-6 h-6 text-[#059669] shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-slate-500">
                        Email Address
                      </p>
                      <p className="text-base font-semibold text-slate-800 break-all">
                        {showValue(elderly.email)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Health Overview */}
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-4">
                  Today's Health Overview
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                  {[
                    { title: "Blood Pressure", icon: HeartPulse },
                    { title: "Heart Rate", icon: Activity },
                    { title: "Blood Sugar", icon: Droplets },
                    { title: "Medications Today", icon: Clock },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="bg-white rounded-2xl border-2 border-slate-200/80 p-6 shadow-sm"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-base font-bold text-slate-600">
                            {item.title}
                          </span>
                          <Icon className="w-6 h-6 text-[#059669]" />
                        </div>

                        <p className="text-lg font-bold text-slate-500 mt-4">
                          No data available yet
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Caregiver and Schedule */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-7">

                {/* Assigned Caregivers */}
                <div className="xl:col-span-5 bg-white rounded-2xl border-2 border-slate-200/80 p-6 sm:p-7 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      My Caregivers
                    </h3>

                    <Link
                      to="/elderly/my-caregivers"
                      className="text-sm font-bold text-[#059669]"
                    >
                      Full Details →
                    </Link>
                  </div>

                  {caregivers.length === 0 ? (
                    <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                      <Users className="w-12 h-12 text-[#059669] mx-auto mb-3" />

                      <p className="font-bold text-slate-800">
                        No accepted caregivers yet
                      </p>

                      <p className="text-sm text-slate-500 mt-2">
                        Caregivers will appear here after they accept your request.
                      </p>

                      <Link
                        to="/elderly/my-caregivers"
                        className="inline-block mt-4 px-5 py-2 rounded-lg bg-[#103b2d] text-white font-semibold"
                      >
                        Find Caregivers
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {caregivers.slice(0, 3).map((caregiver) => (
                        <div
                          key={caregiver._id}
                          className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center">
                              <UserCheck className="text-[#059669]" />
                            </div>

                            <div className="min-w-0">
                              <h4 className="font-extrabold text-slate-900">
                                {caregiver.fullName}
                              </h4>
                              <p className="text-sm text-[#059669] font-semibold">
                                {caregiver.qualification || "Caregiver"}
                              </p>
                            </div>
                          </div>

                          {caregiver.phone && (
                            <p className="text-sm text-slate-600 mt-3 flex items-center gap-2">
                              <Phone size={15} />
                              {caregiver.phone}
                            </p>
                          )}

                          {caregiver.address && (
                            <p className="text-sm text-slate-600 mt-2 flex items-center gap-2">
                              <MapPin size={15} />
                              {caregiver.address}
                            </p>
                          )}

                          <span className="inline-flex mt-3 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                            Accepted
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Today's Schedule */}
                <div className="xl:col-span-7 bg-white rounded-2xl border-2 border-slate-200/80 p-6 sm:p-7 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      Today's Care Schedule
                    </h3>

                    <Link
                      to="/elderly/care-schedule"
                      className="text-sm font-bold text-[#059669]"
                    >
                      Open Schedule →
                    </Link>
                  </div>

                  {todaySchedules.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                      <CalendarClock className="w-12 h-12 text-[#059669] mx-auto mb-3" />

                      <p className="font-bold text-slate-800">
                        No visits scheduled for today
                      </p>

                      <p className="text-sm text-slate-500 mt-2">
                        Your caregiver's visits for today will appear here.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {todaySchedules.map((schedule) => (
                        <div
                          key={schedule._id}
                          className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200"
                        >
                          <div className="flex justify-between items-start gap-3">
                            <h4 className="text-lg font-extrabold text-slate-900">
                              {schedule.activity}
                            </h4>

                            <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${getStatusStyle(schedule.status)}`}>
                              {schedule.status}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-sm text-slate-600 mt-3">
                            <Clock size={16} className="text-[#059669]" />
                            {schedule.startTime}
                            {schedule.endTime && ` - ${schedule.endTime}`}
                          </div>

                          {schedule.notes && (
                            <p className="text-sm text-slate-600 mt-3">
                              {schedule.notes}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <p className="text-sm text-slate-500">
                      {upcomingSchedules.length} upcoming or current scheduled visit(s).
                    </p>
                  </div>
                </div>
              </div>

              {/* Appointments and Family */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-7">

                {/* Appointments */}
                <div className="xl:col-span-7 bg-white rounded-2xl border-2 border-slate-200/80 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                      <CalendarClock className="w-5 h-5 text-[#059669]" />
                      Upcoming Appointments
                    </h3>
                  </div>

                  <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                    <CalendarPlus className="w-12 h-12 text-[#059669] mx-auto mb-3" />

                    <p className="font-bold text-slate-800">
                      No appointments available yet
                    </p>

                    <p className="text-sm text-slate-500 mt-2">
                      Appointment information will appear here when connected.
                    </p>
                  </div>
                </div>

                <div className="xl:col-span-5 space-y-6">

                  {/* Subscription */}
                  <div className="bg-white rounded-2xl border-2 border-emerald-200 p-6 shadow-sm space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-extrabold uppercase text-[#059669]">
                      <Sparkles className="w-4 h-4" />
                      Subscription
                    </span>

                    <h4 className="text-xl font-extrabold text-slate-900">
                      No active subscription data
                    </h4>

                    <p className="text-base text-slate-600">
                      Your subscription details will appear here once a plan
                      is connected to your account.
                    </p>

                    <Link
                      to="/elderly/subscription-plans"
                      className="inline-flex items-center gap-2 text-base font-bold text-[#14532D]"
                    >
                      View Available Plans →
                    </Link>
                  </div>

                  {/* Family Connection Code */}
                  <div className="bg-white rounded-2xl border-2 border-slate-200/80 p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                        <Users className="w-5 h-5 text-[#059669]" />
                        Connected Family
                      </h3>

                      <Link
                        to="/elderly/family-members"
                        className="text-sm font-bold text-[#059669]"
                      >
                        Manage →
                      </Link>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                      <p className="text-xs font-bold uppercase text-[#059669]">
                        Your Family Connection Code
                      </p>

                      <div className="flex items-center justify-between gap-2 mt-2">
                        <p className="text-lg font-extrabold text-[#14532D] tracking-wide break-all">
                          {connectionCode}
                        </p>

                        <button
                          onClick={copyConnectionCode}
                          disabled={!elderly.connectionCode}
                          className="p-2 rounded-lg bg-white text-[#14532D] border border-emerald-200 disabled:opacity-40"
                          title="Copy connection code"
                        >
                          <Copy className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-slate-500">
                      Share this code with your family members so they can request to connect with you.
                    </p>

                    <p className="text-sm text-slate-600">
                      {acceptedFamilyRequests.length} family member(s) connected.
                    </p>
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
