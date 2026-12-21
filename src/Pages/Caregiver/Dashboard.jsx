
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  UserCheck,
  CalendarClock,
  ClipboardList,
  CheckCircle2,
  Clock,
  Pill,
  ArrowRight,
  Sparkles,
  BellRing,
  XCircle,
  UserRound,
  MapPin,
  Phone,
  Mail,
  RefreshCw,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import StatCard from "../../Components/StatCard";

import {
  getMyCaregiverProfileAPI,
  getCaregiverRequestsAPI,
  updateCareRequestStatusAPI,
  getCaregiverSubscriptionPaymentsAPI,
} from "../../Services/AllApi";

export default function CaregiverDashboard() {
  const [caregiver, setCaregiver] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [requests, setRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [requestError, setRequestError] = useState("");
  const [requestActionId, setRequestActionId] = useState(null);

  const [assignedSubs, setAssignedSubs] = useState([]);
  const [subsLoading, setSubsLoading] = useState(true);

  // Fetch caregiver profile
  const getCaregiverProfile = async () => {
    try {
      const response = await getMyCaregiverProfileAPI();
      setCaregiver(response.data.caregiver);
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message ||
        "Unable to fetch caregiver profile"
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch incoming care requests
  const getCareRequests = async () => {
    try {
      setRequestError("");

      const response = await getCaregiverRequestsAPI();

      const requestList =
        response.data.requests ||
        response.data.careRequests ||
        [];

      setRequests(requestList);
    } catch (err) {
      console.log(err);
      setRequestError(
        err.response?.data?.message ||
        "Unable to fetch care requests"
      );
    } finally {
      setRequestsLoading(false);
    }
  };

  // Fetch assigned subscription payment statuses (caregiver-scoped only)
  const getAssignedSubscriptions = async () => {
    try {
      const response = await getCaregiverSubscriptionPaymentsAPI();
      setAssignedSubs(response.data?.subscriptions || []);
    } catch (err) {
      console.log(err);
    } finally {
      setSubsLoading(false);
    }
  };

  useEffect(() => {
    getCaregiverProfile();
    getCareRequests();
    getAssignedSubscriptions();
  }, []);

  // Accept or reject a care request
  const handleRequestStatus = async (id, status) => {
    try {
      setRequestActionId(id);
      setRequestError("");

      await updateCareRequestStatusAPI(id, status);

      setRequests((previousRequests) =>
        previousRequests.map((request) =>
          request._id === id
            ? { ...request, status }
            : request
        )
      );
    } catch (err) {
      console.log(err);

      setRequestError(
        err.response?.data?.message ||
        "Unable to update care request"
      );
    } finally {
      setRequestActionId(null);
    }
  };

  const caregiverName = caregiver?.fullName || "Caregiver";

  const caregiverStatus =
    caregiver?.status === "approved"
      ? "Approved Caregiver"
      : caregiver?.status === "rejected"
      ? "Application Rejected"
      : "Approval Pending";

  // Request counts
  const pendingRequests = requests.filter(
    (request) => request.status === "pending"
  ).length;

  const acceptedRequests = requests.filter(
    (request) => request.status === "accepted"
  ).length;

  const rejectedRequests = requests.filter(
    (request) => request.status === "rejected"
  ).length;

  const totalRequests = requests.length;

  const getStatusStyle = (status) => {
    if (status === "accepted") {
      return "bg-emerald-100 text-emerald-700";
    }

    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-amber-100 text-amber-700";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">

      <Sidebar portal="caregiver" />

      <div className="flex-1 flex flex-col min-w-0">

        <DashboardHeader
          title="Caregiver Dashboard"
          subtitle="Manage care requests and your elderly care connections"
          userName={caregiverName}
          userRole={caregiverStatus}
          avatar="/images/avatar-1.svg"
        />

        <main className="p-4 sm:p-8 space-y-8">

          {loading ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
              <p className="text-slate-500">
                Loading caregiver profile...
              </p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-red-700">
              {error}
            </div>
          ) : caregiver && (
            <>

              {/* Welcome Banner */}
              <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-7 sm:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">

                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold uppercase tracking-wider text-emerald-100">
                    <Sparkles className="w-3.5 h-3.5" />
                    {caregiverStatus}
                  </div>

                  <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold">
                    Welcome back, {caregiverName}
                  </h2>

                  <p className="mt-1.5 text-sm sm:text-base text-emerald-50/90 max-w-2xl">
                    {caregiver.status === "approved"
                      ? "Your caregiver account is approved. You can review and manage incoming care requests."
                      : caregiver.status === "rejected"
                      ? "Your caregiver application was rejected. Please contact the administrator."
                      : "Your caregiver registration is waiting for admin approval. You can access your profile while your application is reviewed."}
                  </p>

                  <p className="mt-3 text-sm text-emerald-100">
                    Email: {caregiver.email}
                  </p>

                  <p className="text-sm text-emerald-100">
                    Phone: {caregiver.phone}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">

                  <Link
                    to="/caregiver/profile"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#14532D] font-bold text-sm hover:bg-emerald-50 shadow-md"
                  >
                    My Profile
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/caregiver/care-schedule"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/15 border border-white/25 text-white font-bold text-sm hover:bg-white/25"
                  >
                    Care Schedule
                  </Link>

                </div>
              </div>

              {/* KPI Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                <StatCard
                  title="Total Care Requests"
                  value={totalRequests}
                  badge="All Requests"
                  subtitle="Requests received"
                  icon={<UserCheck className="w-6 h-6" />}
                />

                <StatCard
                  title="Pending Requests"
                  value={pendingRequests}
                  badge="Waiting"
                  subtitle="Requests awaiting your response"
                  iconWrapClass="bg-amber-50 text-amber-600"
                  icon={<BellRing className="w-6 h-6" />}
                />

                <StatCard
                  title="Accepted Requests"
                  value={acceptedRequests}
                  badge="Accepted"
                  subtitle="Your active care connections"
                  icon={<CheckCircle2 className="w-6 h-6" />}
                />

                <StatCard
                  title="Rejected Requests"
                  value={rejectedRequests}
                  badge="Rejected"
                  subtitle="Requests you declined"
                  iconWrapClass="bg-red-50 text-red-600"
                  icon={<XCircle className="w-6 h-6" />}
                />

              </div>

              {/* Incoming Care Requests */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Incoming Care Requests
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      Review requests from elderly members and respond.
                    </p>
                  </div>

                  <button
                    onClick={getCareRequests}
                    disabled={requestsLoading}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Refresh Requests
                  </button>

                </div>

                {requestError && (
                  <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    {requestError}
                  </div>
                )}

                {requestsLoading ? (
                  <div className="text-center py-10">
                    <p className="text-slate-500">
                      Loading care requests...
                    </p>
                  </div>
                ) : requests.length === 0 ? (
                  <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">

                    <UserRound className="w-10 h-10 text-slate-300 mx-auto mb-3" />

                    <h4 className="font-bold text-slate-700">
                      No Care Requests Yet
                    </h4>

                    <p className="text-sm text-slate-500 mt-1">
                      Incoming care requests will appear here.
                    </p>

                  </div>
                ) : (

                  <div className="space-y-5">

                    {requests.map((request) => {
                      const elderly = request.elderlyId;

                      return (
                        <div
                          key={request._id}
                          className="border border-slate-200 rounded-2xl p-5 hover:border-emerald-200 transition"
                        >

                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">

                            <div className="flex items-center gap-3">

                              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-[#14532D] flex items-center justify-center shrink-0">
                                <UserRound className="w-6 h-6" />
                              </div>

                              <div>
                                <h4 className="font-bold text-slate-900 text-base">
                                  {elderly?.fullName || "Elderly Member"}
                                </h4>

                                <p className="text-xs text-slate-500 mt-1">
                                  Requested by {request.requestedBy?.userName || elderly?.fullName || "User"}
                                </p>

                                <div className="flex flex-wrap items-center gap-2 mt-2">
                                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${request.requestType === "subscription" ? "bg-emerald-50 text-[#14532D] border border-emerald-200" : "bg-blue-50 text-blue-700 border border-blue-200"}`}>
                                    {request.requestType === "subscription"
                                      ? `Subscription: ${request.planId?.planName || "Care Plan"}`
                                      : `Appointment${request.appointmentType ? `: ${request.appointmentType}` : ""}`}
                                  </span>
                                  {request.requestType === "individual" && request.status === "accepted" && request.paymentStatus && request.paymentStatus !== "not_required" && (
                                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${request.paymentStatus === "paid" ? "bg-emerald-100 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
                                      {request.paymentStatus === "paid" ? "Paid" : request.paymentStatus.replace("_", " ")}
                                    </span>
                                  )}
                                </div>
                              </div>

                            </div>

                            <span
                              className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize w-fit ${getStatusStyle(request.status)}`}
                            >
                              {request.status}
                            </span>

                          </div>

                          {/* Elderly Information */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">

                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                              {elderly?.email || "Not provided"}
                            </div>

                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                              {elderly?.phone || "Not provided"}
                            </div>

                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                              Age: {elderly?.age || "Not provided"}
                            </div>

                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                              {elderly?.address || "Address not provided"}
                            </div>

                            <div className="text-sm text-slate-600">
                              <span className="font-semibold text-slate-700">
                                Gender:
                              </span>{" "}
                              {elderly?.gender || "Not provided"}
                            </div>

                          </div>

                          {elderly?.medicalConditions && (
                            <div className="mt-4 p-3 rounded-xl bg-slate-50">
                              <p className="text-xs font-bold text-slate-500 mb-1">
                                Medical Conditions
                              </p>

                              <p className="text-sm text-slate-700">
                                {elderly.medicalConditions}
                              </p>
                            </div>
                          )}

                          {/* Request Message */}
                          <div className="mt-4 p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">

                            <p className="text-xs font-bold text-emerald-800 mb-1">
                              Care Request Message
                            </p>

                            <p className="text-sm text-slate-700">
                              {request.message || "No message provided."}
                            </p>

                          </div>

                          {/* Request Actions */}
                          {request.status === "pending" && caregiver.status === "approved" && (

                            <div className="flex flex-wrap gap-3 mt-5">

                              <button
                                onClick={() =>
                                  handleRequestStatus(request._id, "accepted")
                                }
                                disabled={requestActionId === request._id}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14532D] text-white text-sm font-bold hover:bg-[#166534] disabled:opacity-50"
                              >
                                <CheckCircle2 className="w-4 h-4" />

                                {requestActionId === request._id
                                  ? "Updating..."
                                  : "Accept Request"}
                              </button>

                              <button
                                onClick={() =>
                                  handleRequestStatus(request._id, "rejected")
                                }
                                disabled={requestActionId === request._id}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm font-bold hover:bg-red-100 disabled:opacity-50"
                              >
                                <XCircle className="w-4 h-4" />
                                Reject Request
                              </button>

                            </div>

                          )}

                          {request.status === "pending" && caregiver.status !== "approved" && (
                            <p className="mt-4 text-sm text-amber-700">
                              Your caregiver account must be approved before you can respond to requests.
                            </p>
                          )}

                          {request.status === "accepted" && (
                            <p className="mt-4 text-sm font-semibold text-emerald-700">
                              <CheckCircle2 className="w-4 h-4 inline mr-1" />
                              You accepted this care request.
                            </p>
                          )}

                          {request.status === "rejected" && (
                            <p className="mt-4 text-sm font-semibold text-red-600">
                              <XCircle className="w-4 h-4 inline mr-1" />
                              You rejected this care request.
                            </p>
                          )}

                        </div>
                      );
                    })}

                  </div>

                )}

              </div>

              {/* Caregiver Subscription Payment Status */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Assigned Subscription Payments
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Payment and billing status for care plans assigned to you.
                    </p>
                  </div>
                  <button
                    onClick={getAssignedSubscriptions}
                    disabled={subsLoading}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Refresh
                  </button>
                </div>

                {subsLoading ? (
                  <p className="text-sm text-slate-500 py-4">
                    Loading assigned subscription payments...
                  </p>
                ) : assignedSubs.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4">
                    No subscription plans assigned to you yet.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {assignedSubs.map((sub) => (
                      <div
                        key={sub._id}
                        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5 text-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-bold text-slate-900 text-base">
                            {sub.elderlyName}
                          </h4>
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${
                              sub.paymentStatus === "successful"
                                ? "bg-emerald-100 text-emerald-800"
                                : sub.paymentStatus === "failed"
                                ? "bg-red-100 text-red-700"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            Payment: {sub.paymentStatus}
                          </span>
                        </div>
                        <p className="text-slate-700">
                          <strong>Plan:</strong> {sub.planName} — ₹
                          {Number(sub.monthlyAmount || 0).toLocaleString("en-IN")}
                          /month
                        </p>
                        <p className="text-slate-600">
                          <strong>Visits:</strong> {sub.visitsPerDay} per day •{" "}
                          <strong>Duration:</strong> {sub.visitDuration} minutes
                        </p>
                        <p className="text-slate-600">
                          <strong>Start Date:</strong>{" "}
                          {sub.startDate
                            ? new Date(sub.startDate).toLocaleDateString("en-IN")
                            : "—"}
                          {" • "}
                          <strong>Next Billing:</strong>{" "}
                          {sub.nextBillingDate
                            ? new Date(sub.nextBillingDate).toLocaleDateString("en-IN")
                            : "—"}
                        </p>
                        <p className="text-slate-600">
                          <strong>Subscription Status:</strong>{" "}
                          <span className="font-bold capitalize text-[#14532D]">
                            {(sub.subscriptionStatus || "").replace("_", " ")}
                          </span>
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Caregiver Information and Account Information */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

                {/* Caregiver Information */}
                <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">

                  <h3 className="text-lg font-bold text-slate-900 mb-5">
                    My Caregiver Information
                  </h3>

                  <div className="space-y-4">

                    <div>
                      <p className="text-xs text-slate-500">
                        Full Name
                      </p>
                      <p className="font-semibold text-slate-900">
                        {caregiver.fullName}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Qualification
                      </p>
                      <p className="font-semibold text-slate-900">
                        {caregiver.qualification || "Not provided"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Experience
                      </p>
                      <p className="font-semibold text-slate-900">
                        {caregiver.experience || 0} years
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Account Status
                      </p>
                      <p className="font-semibold text-emerald-700 capitalize">
                        {caregiver.status}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Accepted Care Connections
                      </p>
                      <p className="font-semibold text-slate-900">
                        {acceptedRequests} elderly member(s)
                      </p>
                    </div>

                  </div>
                </div>

                {/* Account Information */}
                <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">

                  <h3 className="text-lg font-bold text-slate-900 mb-5">
                    Account Information
                  </h3>

                  <div className="space-y-4">

                    <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 flex items-start gap-3.5">

                      <div className="w-9 h-9 rounded-xl bg-[#14532D] text-white flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          Registration Successful
                        </p>
                        <p className="text-xs text-slate-600 mt-1">
                          Your caregiver account has been created successfully.
                        </p>
                      </div>

                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-3.5">

                      <div className="w-9 h-9 rounded-xl bg-[#059669] text-white flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          Approval Status
                        </p>
                        <p className="text-xs text-slate-600 mt-1">
                          {caregiverStatus}
                        </p>
                      </div>

                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-3.5">

                      <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#14532D] flex items-center justify-center shrink-0">
                        <Pill className="w-4 h-4" />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          Care Connections
                        </p>
                        <p className="text-xs text-slate-600 mt-1">
                          {acceptedRequests > 0
                            ? `You have ${acceptedRequests} accepted care request(s).`
                            : "You don't have any accepted care requests yet."}
                        </p>
                      </div>

                    </div>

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
