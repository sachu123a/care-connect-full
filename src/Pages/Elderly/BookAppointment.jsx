import { useEffect, useState } from "react";
import {
  CalendarPlus,
  CheckCircle2,
  Clock,
  MapPin,
  Send,
  CreditCard,
  LoaderCircle,
  AlertCircle,
  XCircle,
} from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import {
  getApprovedCaregiversAPI,
  getMyFamilyConnectionsAPI,
  getAppointmentFeeAPI,
  getMyElderlyCareRequestsAPI,
  getMyFamilyCareRequestsAPI,
  createCareRequestAPI,
  createAppointmentCheckoutAPI,
} from "../../Services/AllApi";

export default function ElderlyBookAppointment({ portal = "elderly" }) {
  const isFamily = portal === "family";

  const [caregivers, setCaregivers] = useState([]);
  const [connections, setConnections] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [appointmentFee, setAppointmentFee] = useState(null);

  const [formData, setFormData] = useState({
    elderlyId: "",
    caregiverId: "",
    appointmentType: "Health Checkup",
    appointmentDate: "",
    preferredTime: "10:00 AM (Morning)",
    location: "",
    message: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [payingId, setPayingId] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  let currentUser;
  try {
    currentUser = JSON.parse(localStorage.getItem("user"));
  } catch {
    currentUser = null;
  }

  const fetchData = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const calls = [
        getApprovedCaregiversAPI(),
        getAppointmentFeeAPI(),
        isFamily ? getMyFamilyCareRequestsAPI() : getMyElderlyCareRequestsAPI(),
      ];

      if (isFamily) {
        calls.push(getMyFamilyConnectionsAPI());
      }

      const results = await Promise.all(calls);

      const cgList = results[0].data?.caregivers || [];
      setCaregivers(cgList);

      if (results[1].data?.amount) {
        setAppointmentFee(results[1].data.amount);
      }

      const allRequests = results[2].data?.requests || [];
      setAppointments(
        allRequests.filter((item) => item.requestType === "individual")
      );

      let firstElderlyId = "";
      if (isFamily && results[3]) {
        const connected = results[3].data?.connections || [];
        setConnections(connected);
        const firstValid = connected.find((c) => c.elderlyId?._id);
        if (firstValid) firstElderlyId = firstValid.elderlyId._id;
      }

      setFormData((prev) => ({
        ...prev,
        caregiverId: prev.caregiverId || (cgList[0]?._id || ""),
        elderlyId: prev.elderlyId || firstElderlyId,
      }));
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          "Unable to load appointment data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    const load = async () => {
      try {
        const calls = [
          getApprovedCaregiversAPI(),
          getAppointmentFeeAPI(),
          isFamily ? getMyFamilyCareRequestsAPI() : getMyElderlyCareRequestsAPI(),
        ];

        if (isFamily) {
          calls.push(getMyFamilyConnectionsAPI());
        }

        const results = await Promise.all(calls);
        if (ignore) return;

        const cgList = results[0].data?.caregivers || [];
        setCaregivers(cgList);

        if (results[1].data?.amount) {
          setAppointmentFee(results[1].data.amount);
        }

        const allRequests = results[2].data?.requests || [];
        setAppointments(
          allRequests.filter((item) => item.requestType === "individual")
        );

        let firstElderlyId = "";
        if (isFamily && results[3]) {
          const connected = results[3].data?.connections || [];
          setConnections(connected);
          const firstValid = connected.find((c) => c.elderlyId?._id);
          if (firstValid) firstElderlyId = firstValid.elderlyId._id;
        }

        setFormData((prev) => ({
          ...prev,
          caregiverId: prev.caregiverId || cgList[0]?._id || "",
          elderlyId: prev.elderlyId || firstElderlyId,
        }));
      } catch (err) {
        if (!ignore) {
          setErrorMessage(
            err.response?.data?.message ||
              "Unable to load appointment data. Please try again."
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    load();
    return () => {
      ignore = true;
    };
  }, [isFamily]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    if (isFamily && !formData.elderlyId) {
      setErrorMessage("Please select a connected elderly member.");
      return;
    }

    if (!formData.caregiverId) {
      setErrorMessage("Please select an approved caregiver.");
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        requestType: "individual",
        caregiverId: formData.caregiverId,
        appointmentType: formData.appointmentType,
        appointmentDate: formData.appointmentDate || undefined,
        preferredTime: formData.preferredTime,
        location: formData.location,
        message: formData.message,
      };

      if (isFamily) {
        payload.elderlyId = formData.elderlyId;
      }

      const result = await createCareRequestAPI(payload);

      if (result.status === 200 || result.status === 201) {
        setSuccessMessage(
          result.data?.message ||
            "Appointment request sent! One-time payment will unlock after caregiver acceptance."
        );
        setFormData((prev) => ({
          ...prev,
          appointmentDate: "",
          location: "",
          message: "",
        }));
        await fetchData();
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          "Unable to submit appointment request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handlePayAppointment = async (careRequestId) => {
    try {
      setPayingId(careRequestId);
      setErrorMessage("");

      const result = await createAppointmentCheckoutAPI(careRequestId);
      const checkoutUrl = result.data?.checkoutUrl;

      if (!checkoutUrl) {
        throw new Error("Stripe Checkout URL was not returned.");
      }

      window.location.assign(checkoutUrl);
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          err.message ||
          "Unable to start Stripe payment."
      );
      setPayingId("");
    }
  };

  const formatDate = (dateVal) => {
    if (!dateVal) return "Flexible date";
    return new Date(dateVal).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal={portal} />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          large={!isFamily}
          title="Book an Appointment"
          subtitle="Request a caregiver visit, health checkup, or doctor consultation with easy-to-read options"
          userName={currentUser?.userName || (isFamily ? "Family Member" : "Elderly Member")}
          userRole={isFamily ? "Family Care Circle" : "Elderly Member"}
          avatar="/images/avatar-2.svg"
        />

        <main className="p-4 sm:p-8 max-w-5xl space-y-8">
          {/* Appointment Workflow Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-6 sm:p-7 shadow-md">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-200 mb-3">
              <CalendarPlus className="w-4 h-4" />
              How Appointment Booking Works
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs sm:text-sm text-center">
              <div className="rounded-xl bg-white text-[#14532D] p-3 font-bold">
                1. Book Appointment
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-3 font-semibold">
                2. Request Sent
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-3 font-semibold">
                3. Caregiver Accepts
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-3 font-semibold">
                4. One-Time Payment
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-3 font-semibold">
                5. Confirmed Visit
              </div>
            </div>
          </div>

          {successMessage && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#14532D] font-semibold">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 font-semibold">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Appointment Request Form */}
          <div className="bg-white rounded-3xl border-2 border-slate-200/90 p-6 sm:p-9 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Appointment Request Form
                </h2>
                <p className="text-base text-slate-600 mt-1">
                  Fill out the details below. One-time payment via Stripe unlocks after your caregiver accepts.
                </p>
              </div>
              {appointmentFee !== null && (
                <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[#14532D] text-sm font-extrabold">
                  Fee: ₹{Number(appointmentFee).toLocaleString("en-IN")} / visit
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {isFamily && (
                  <div>
                    <label className="block text-base font-bold text-slate-800 mb-2">
                      Select Elderly Member
                    </label>
                    <select
                      name="elderlyId"
                      value={formData.elderlyId}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-base font-semibold text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                    >
                      <option value="">Choose elderly member</option>
                      {connections.map(
                        (conn) =>
                          conn.elderlyId && (
                            <option key={conn._id} value={conn.elderlyId._id}>
                              {conn.elderlyId.fullName}
                            </option>
                          )
                      )}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-base font-bold text-slate-800 mb-2">
                    Select Caregiver
                  </label>
                  <select
                    name="caregiverId"
                    value={formData.caregiverId}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-base font-semibold text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                  >
                    <option value="">Choose approved caregiver</option>
                    {caregivers.map((cg) => (
                      <option key={cg._id} value={cg._id}>
                        {cg.fullName}
                        {cg.qualification ? ` (${cg.qualification})` : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-base font-bold text-slate-800 mb-2">
                    Appointment Type
                  </label>
                  <select
                    name="appointmentType"
                    value={formData.appointmentType}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-base font-semibold text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                  >
                    <option>Health Checkup</option>
                    <option>Regular Care Visit</option>
                    <option>Medication Assistance</option>
                    <option>Personal Assistance</option>
                    <option>Doctor Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-base font-bold text-slate-800 mb-2">
                    Appointment Date
                  </label>
                  <input
                    type="date"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-base font-semibold text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-base font-bold text-slate-800 mb-2">
                    Preferred Time
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-base font-semibold text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                  >
                    <option>10:00 AM (Morning)</option>
                    <option>08:30 AM (Early Morning)</option>
                    <option>01:30 PM (Afternoon)</option>
                    <option>04:00 PM (Evening)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-base font-bold text-slate-800 mb-2">
                    Visit Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter visit address..."
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-base font-semibold text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-base font-bold text-slate-800 mb-2">
                  Reason &amp; Additional Notes
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Describe what assistance is needed during this visit..."
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-base text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting || loading || caregivers.length === 0}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-extrabold text-base shadow-lg hover:opacity-95 transition-all disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Submit Appointment Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Submitted Appointment Requests Status */}
          <div className="bg-white rounded-3xl border-2 border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5">
            <h3 className="text-xl font-extrabold text-slate-900">
              My Submitted Appointment Requests
            </h3>

            {loading ? (
              <div className="py-8 text-center">
                <LoaderCircle className="w-8 h-8 animate-spin text-[#059669] mx-auto" />
              </div>
            ) : appointments.length === 0 ? (
              <p className="text-slate-500">
                No individual appointment requests submitted yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {appointments.map((appt) => {
                  const isAccepted = appt.status === "accepted";
                  const isRejected = appt.status === "rejected";
                  const isPaid = appt.paymentStatus === "paid";
                  const isFailed = appt.paymentStatus === "failed";
                  const canPay = isAccepted && !isPaid;

                  return (
                    <div
                      key={appt._id}
                      className={`rounded-2xl border-2 p-5 space-y-3 ${
                        isPaid
                          ? "bg-emerald-50/70 border-emerald-200"
                          : isRejected
                          ? "bg-rose-50/60 border-rose-200"
                          : "bg-amber-50/70 border-amber-200"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-extrabold uppercase text-[#14532D]">
                          {appt.appointmentType || "Individual Care Visit"}
                        </span>
                        {isPaid ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-[#14532D] border border-emerald-300 text-xs font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                            Accepted &amp; Paid
                          </span>
                        ) : isAccepted ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-amber-800 border border-amber-300 text-xs font-bold">
                            <Clock className="w-3.5 h-3.5" />
                            {isFailed ? "Payment Failed" : "Accepted — Unpaid"}
                          </span>
                        ) : isRejected ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-rose-700 border border-rose-300 text-xs font-bold">
                            <XCircle className="w-3.5 h-3.5" />
                            Rejected
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-amber-800 border border-amber-300 text-xs font-bold">
                            <Clock className="w-3.5 h-3.5" />
                            Pending Caregiver Review
                          </span>
                        )}
                      </div>

                      <p className="text-lg font-extrabold text-slate-900">
                        Caregiver: {appt.caregiverId?.fullName || "Assigned Caregiver"}
                      </p>

                      {appt.elderlyId?.fullName && isFamily && (
                        <p className="text-sm font-semibold text-slate-700">
                          Elderly: {appt.elderlyId.fullName}
                        </p>
                      )}

                      <p className="text-base text-slate-700">
                        {formatDate(appt.appointmentDate)}
                        {appt.preferredTime ? ` • ${appt.preferredTime}` : ""}
                      </p>

                      {appt.location && (
                        <p className="text-sm text-slate-600 flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-[#059669]" />
                          {appt.location}
                        </p>
                      )}

                      {appt.lastPaymentError && isFailed && (
                        <p className="text-xs font-semibold text-rose-600">
                          {appt.lastPaymentError}
                        </p>
                      )}

                      {canPay && (
                        <button
                          type="button"
                          onClick={() => handlePayAppointment(appt._id)}
                          disabled={payingId === appt._id}
                          className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white text-sm font-extrabold hover:opacity-95 disabled:opacity-60"
                        >
                          {payingId === appt._id ? (
                            <>
                              <LoaderCircle className="w-4 h-4 animate-spin" />
                              Redirecting to Stripe...
                            </>
                          ) : (
                            <>
                              <CreditCard className="w-4 h-4" />
                              {isFailed ? "Retry Payment" : "Pay Now"} — ₹
                              {Number(appt.amount || appointmentFee || 0).toLocaleString("en-IN")}
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
