import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Crown,
  LoaderCircle,
  Clock,
  CreditCard,
  XCircle,
  Send,
  AlertCircle,
} from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import {
  getSubscriptionPlansAPI,
  getApprovedCaregiversAPI,
  getMyFamilyConnectionsAPI,
  getMySubscriptionsAPI,
  getMyElderlyCareRequestsAPI,
  getMyFamilyCareRequestsAPI,
  createCareRequestAPI,
  createSubscriptionCheckoutAPI,
  cancelSubscriptionAPI,
} from "../../Services/AllApi";

export default function ElderlySubscriptionPlans({ portal = "elderly" }) {
  const isFamily = portal === "family";

  const [plans, setPlans] = useState([]);
  const [caregivers, setCaregivers] = useState([]);
  const [connections, setConnections] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [subRequests, setSubRequests] = useState([]);

  const [selectedElderlyId, setSelectedElderlyId] = useState("");
  const [selectedCaregiverId, setSelectedCaregiverId] = useState("");
  const [selectedPlanId, setSelectedPlanId] = useState("");
  const [requestMessage, setRequestMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [payingId, setPayingId] = useState("");
  const [cancellingId, setCancellingId] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  let currentUser;
  try {
    currentUser = JSON.parse(localStorage.getItem("user"));
  } catch {
    currentUser = null;
  }

  const fetchAllData = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const requests = [
        getSubscriptionPlansAPI(),
        getApprovedCaregiversAPI(),
        getMySubscriptionsAPI(),
        isFamily ? getMyFamilyCareRequestsAPI() : getMyElderlyCareRequestsAPI(),
      ];

      if (isFamily) {
        requests.push(getMyFamilyConnectionsAPI());
      }

      const results = await Promise.all(requests);

      const planList = results[0].data?.plans || [];
      setPlans(planList);

      const caregiverList = results[1].data?.caregivers || [];
      setCaregivers(caregiverList);
      if (caregiverList.length > 0 && !selectedCaregiverId) {
        setSelectedCaregiverId(caregiverList[0]._id);
      }

      setSubscriptions(results[2].data?.subscriptions || []);

      const allCareRequests = results[3].data?.requests || [];
      setSubRequests(
        allCareRequests.filter((item) => item.requestType === "subscription")
      );

      if (isFamily && results[4]) {
        const connected = results[4].data?.connections || [];
        setConnections(connected);
        const firstValid = connected.find((c) => c.elderlyId?._id);
        if (firstValid && !selectedElderlyId) {
          setSelectedElderlyId(firstValid.elderlyId._id);
        }
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          "Unable to load subscription plans. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    const load = async () => {
      try {
        const requests = [
          getSubscriptionPlansAPI(),
          getApprovedCaregiversAPI(),
          getMySubscriptionsAPI(),
          isFamily ? getMyFamilyCareRequestsAPI() : getMyElderlyCareRequestsAPI(),
        ];

        if (isFamily) {
          requests.push(getMyFamilyConnectionsAPI());
        }

        const results = await Promise.all(requests);
        if (ignore) return;

        setPlans(results[0].data?.plans || []);

        const caregiverList = results[1].data?.caregivers || [];
        setCaregivers(caregiverList);
        if (caregiverList.length > 0) {
          setSelectedCaregiverId((prev) => prev || caregiverList[0]._id);
        }

        setSubscriptions(results[2].data?.subscriptions || []);

        const allCareRequests = results[3].data?.requests || [];
        setSubRequests(
          allCareRequests.filter((item) => item.requestType === "subscription")
        );

        if (isFamily && results[4]) {
          const connected = results[4].data?.connections || [];
          setConnections(connected);
          const firstValid = connected.find((c) => c.elderlyId?._id);
          if (firstValid) {
            setSelectedElderlyId((prev) => prev || firstValid.elderlyId._id);
          }
        }
      } catch (err) {
        if (!ignore) {
          setErrorMessage(
            err.response?.data?.message ||
              "Unable to load subscription plans. Please try again."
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

  const handleSubmitSubscriptionRequest = async (planId) => {
    const targetPlanId = planId || selectedPlanId;

    if (!targetPlanId) {
      setErrorMessage("Please select a subscription plan.");
      return;
    }

    if (isFamily && !selectedElderlyId) {
      setErrorMessage("Please select a connected elderly member.");
      return;
    }

    if (!selectedCaregiverId) {
      setErrorMessage("Please select an approved caregiver.");
      return;
    }

    try {
      setSubmitting(true);
      setSuccessMessage("");
      setErrorMessage("");

      const payload = {
        requestType: "subscription",
        planId: targetPlanId,
        caregiverId: selectedCaregiverId,
        message:
          requestMessage ||
          "Requesting monthly caregiver subscription care plan.",
      };

      if (isFamily) {
        payload.elderlyId = selectedElderlyId;
      }

      const result = await createCareRequestAPI(payload);

      if (result.status === 200 || result.status === 201) {
        setSuccessMessage(
          result.data?.message ||
            "Subscription request sent to the caregiver. Payment will unlock once accepted."
        );
        setRequestMessage("");
        setSelectedPlanId("");
        await fetchAllData();
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          "Unable to submit subscription request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleProceedToPayment = async (subscriptionId) => {
    try {
      setPayingId(subscriptionId);
      setSuccessMessage("");
      setErrorMessage("");

      const result = await createSubscriptionCheckoutAPI(subscriptionId);
      const checkoutUrl = result.data?.checkoutUrl;

      if (!checkoutUrl) {
        throw new Error("Stripe Checkout URL was not returned.");
      }

      window.location.assign(checkoutUrl);
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          err.message ||
          "Unable to start Stripe Checkout."
      );
      setPayingId("");
    }
  };

  const handleCancelSubscription = async (subscriptionId) => {
    try {
      setCancellingId(subscriptionId);
      setSuccessMessage("");
      setErrorMessage("");

      const result = await cancelSubscriptionAPI(subscriptionId);
      setSuccessMessage(
        result.data?.message || "Subscription cancelled successfully."
      );
      await fetchAllData();
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Unable to cancel subscription."
      );
    } finally {
      setCancellingId("");
    }
  };

  const activeSubscription = subscriptions.find((s) => s.status === "active");
  const pendingPaymentSub = subscriptions.find(
    (s) => s.status === "pending_payment"
  );
  const featuredSubscription = activeSubscription || pendingPaymentSub || null;

  const formatDate = (dateVal) => {
    if (!dateVal) return "—";
    return new Date(dateVal).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("en-IN");
  };

  const getStatusBadge = (status) => {
    const styles = {
      active: "bg-emerald-100 text-emerald-800 border-emerald-200",
      pending_payment: "bg-amber-50 text-amber-800 border-amber-200",
      pending: "bg-blue-50 text-blue-800 border-blue-200",
      past_due: "bg-rose-50 text-rose-700 border-rose-200",
      rejected: "bg-rose-50 text-rose-700 border-rose-200",
      cancelled: "bg-slate-100 text-slate-700 border-slate-200",
      expired: "bg-slate-100 text-slate-700 border-slate-200",
    };
    const labels = {
      active: "Active",
      pending_payment: "Accepted — Pending Payment",
      pending: "Pending Caregiver Approval",
      past_due: "Payment Failed / Past Due",
      rejected: "Rejected",
      cancelled: "Cancelled",
      expired: "Expired",
    };
    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-bold ${
          styles[status] || "bg-slate-100 text-slate-700 border-slate-200"
        }`}
      >
        {labels[status] || status}
      </span>
    );
  };

  // Pending or rejected care requests that don't yet have a subscription doc
  const nonSubscriptionRequests = subRequests.filter(
    (req) => req.status === "pending" || req.status === "rejected"
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal={portal} />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          large={!isFamily}
          title="Subscription Plans"
          subtitle="Clear monthly elderly care plans shared transparently with your connected family members"
          userName={currentUser?.userName || (isFamily ? "Family Member" : "Elderly Member")}
          userRole={
            featuredSubscription?.planId?.planName
              ? `${isFamily ? "Family Member" : "Elderly Member"} • Current Plan: ${featuredSubscription.planId.planName}`
              : isFamily
              ? "Family Care Circle"
              : "Elderly Member"
          }
          avatar="/images/avatar-2.svg"
        />

        <main className="p-4 sm:p-8 space-y-8 max-w-6xl">
          {/* Current Subscription Card */}
          <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-7 sm:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider text-emerald-100">
                <ShieldCheck className="w-4 h-4 text-emerald-200" />
                {activeSubscription
                  ? "Current Subscription Status: Active"
                  : pendingPaymentSub
                  ? "Subscription Accepted — Awaiting Payment"
                  : "No Active Subscription"}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {featuredSubscription?.planId
                  ? `${featuredSubscription.planId.planName} — ₹${formatPrice(
                      featuredSubscription.planId.price
                    )} / month`
                  : "Choose a Monthly Care Plan"}
              </h2>
              <p className="text-base text-emerald-50/95">
                {featuredSubscription?.planId
                  ? `${featuredSubscription.planId.visitsPerDay} visit(s) per day • ${
                      featuredSubscription.planId.visitDuration
                    } minutes each • Caregiver: ${
                      featuredSubscription.caregiverId?.fullName || "Assigned"
                    }`
                  : "Select an approved caregiver and request a plan. You will only be asked to pay via Stripe after the caregiver accepts your request."}
              </p>
            </div>
            <div className="px-6 py-4 rounded-2xl bg-white/15 border border-white/25 text-center shrink-0">
              {activeSubscription?.nextBillingDate ? (
                <>
                  <p className="text-xs font-bold uppercase text-emerald-200">
                    Next Renewal Date
                  </p>
                  <p className="text-lg font-extrabold mt-1">
                    {formatDate(activeSubscription.nextBillingDate)}
                  </p>
                </>
              ) : pendingPaymentSub ? (
                <button
                  type="button"
                  onClick={() => handleProceedToPayment(pendingPaymentSub._id)}
                  disabled={payingId === pendingPaymentSub._id}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#14532D] font-extrabold text-sm hover:bg-emerald-50 disabled:opacity-60"
                >
                  {payingId === pendingPaymentSub._id ? (
                    <LoaderCircle className="w-4 h-4 animate-spin" />
                  ) : (
                    <CreditCard className="w-4 h-4" />
                  )}
                  Proceed to Payment
                </button>
              ) : (
                <>
                  <p className="text-xs font-bold uppercase text-emerald-200">
                    Available Plans
                  </p>
                  <p className="text-lg font-extrabold mt-1">
                    {loading ? "..." : plans.length} Plans
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Alerts */}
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

          {/* Caregiver & Elderly Selection Bar */}
          <div className="bg-white rounded-3xl border-2 border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-5">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                1. Select {isFamily ? "Elderly Member & " : ""}Approved Caregiver
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Choose who will provide care, then click a plan below to send a subscription request.
              </p>
            </div>

            <div className={`grid grid-cols-1 ${isFamily ? "md:grid-cols-3" : "md:grid-cols-2"} gap-4`}>
              {isFamily && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Select Elderly Member
                  </label>
                  <select
                    value={selectedElderlyId}
                    onChange={(e) => setSelectedElderlyId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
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
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Select Approved Caregiver
                </label>
                <select
                  value={selectedCaregiverId}
                  onChange={(e) => setSelectedCaregiverId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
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
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Note for Caregiver (Optional)
                </label>
                <input
                  type="text"
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  placeholder="Share preferred times or care needs..."
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Monthly Pricing Cards (fetched from MongoDB) */}
          {loading ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
              <LoaderCircle className="w-9 h-9 animate-spin text-[#059669] mx-auto" />
              <p className="mt-4 text-slate-500 font-semibold">
                Loading subscription plans...
              </p>
            </div>
          ) : plans.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
              <Sparkles className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="mt-3 text-slate-700 font-bold">
                No active subscription plans available yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {plans.map((plan, index) => {
                const isRecommended = index === 1 || (plans.length === 1 && index === 0);
                const isPremium = index >= 2;
                const isCurrentPlan =
                  activeSubscription?.planId?._id === plan._id;

                return (
                  <div
                    key={plan._id}
                    className={`bg-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative ${
                      isRecommended
                        ? "border-2 border-[#059669] shadow-xl shadow-emerald-950/10"
                        : "border-2 border-slate-200/90 shadow-sm"
                    }`}
                  >
                    {isRecommended && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#14532D] to-[#059669] text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
                          <Sparkles className="w-3.5 h-3.5" />
                          Recommended Plan
                        </span>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mt-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                            isPremium
                              ? "bg-[#14532D] text-white"
                              : isRecommended
                              ? "bg-emerald-50 text-[#14532D] border border-emerald-200"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {isPremium && (
                            <Crown className="w-3.5 h-3.5 text-emerald-300" />
                          )}
                          {plan.planName}
                        </span>
                        {isCurrentPlan && (
                          <span className="text-xs font-bold text-[#059669]">
                            Current Plan
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex items-baseline gap-1">
                        <span
                          className={`text-4xl font-extrabold ${
                            isRecommended ? "text-[#14532D]" : "text-slate-900"
                          }`}
                        >
                          ₹{formatPrice(plan.price)}
                        </span>
                        <span className="text-base font-semibold text-slate-500">
                          / month
                        </span>
                      </div>

                      <p className="mt-2 text-base text-slate-600">
                        {plan.description}
                      </p>

                      <ul className="mt-6 space-y-3.5 text-base text-slate-700">
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                          <span>
                            {plan.visitsPerDay} visit(s) per day
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                          <span>
                            {plan.visitDuration} minutes per visit
                          </span>
                        </li>
                        {(plan.features || []).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <button
                        type="button"
                        disabled={submitting || !selectedCaregiverId || (isFamily && !selectedElderlyId)}
                        onClick={() => handleSubmitSubscriptionRequest(plan._id)}
                        className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-extrabold text-base transition-all disabled:opacity-60 ${
                          isRecommended
                            ? "bg-gradient-to-r from-[#14532D] to-[#059669] text-white shadow-md hover:opacity-95"
                            : isPremium
                            ? "bg-[#14532D] text-white hover:bg-[#059669]"
                            : "bg-emerald-50 border-2 border-emerald-200 text-[#14532D] hover:bg-emerald-100"
                        }`}
                      >
                        {submitting ? (
                          <>
                            <LoaderCircle className="w-5 h-5 animate-spin" />
                            Sending Request...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Request {plan.planName}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* My Subscriptions & Request Status */}
          <div className="bg-white rounded-3xl border-2 border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5">
            <h3 className="text-2xl font-extrabold text-slate-900">
              My Subscription Requests &amp; Active Plans
            </h3>

            {subscriptions.length === 0 && nonSubscriptionRequests.length === 0 ? (
              <p className="text-slate-500 py-4">
                You have not submitted any subscription requests yet.
              </p>
            ) : (
              <div className="space-y-4">
                {/* Subscription records (created once caregiver accepts) */}
                {subscriptions.map((sub) => (
                  <div
                    key={sub._id}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="text-lg font-extrabold text-slate-900">
                          {sub.planId?.planName || "Care Plan"} — ₹
                          {formatPrice(sub.planId?.price)}/mo
                        </h4>
                        {getStatusBadge(sub.status)}
                      </div>
                      <p className="text-sm text-slate-600">
                        Caregiver:{" "}
                        <strong>{sub.caregiverId?.fullName || "—"}</strong>
                        {sub.elderlyId?.fullName && (
                          <>
                            {" "}• Elderly: <strong>{sub.elderlyId.fullName}</strong>
                          </>
                        )}
                      </p>
                      <p className="text-xs text-slate-500">
                        {sub.planId?.visitsPerDay} visit(s)/day •{" "}
                        {sub.planId?.visitDuration} min each
                        {sub.nextBillingDate
                          ? ` • Next billing: ${formatDate(sub.nextBillingDate)}`
                          : ""}
                      </p>
                      {sub.lastPaymentError && (
                        <p className="text-xs font-semibold text-rose-600">
                          {sub.lastPaymentError}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2.5 shrink-0">
                      {sub.status === "pending_payment" && (
                        <button
                          type="button"
                          onClick={() => handleProceedToPayment(sub._id)}
                          disabled={payingId === sub._id}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white text-sm font-bold hover:opacity-95 disabled:opacity-60"
                        >
                          {payingId === sub._id ? (
                            <>
                              <LoaderCircle className="w-4 h-4 animate-spin" />
                              Redirecting...
                            </>
                          ) : (
                            <>
                              <CreditCard className="w-4 h-4" />
                              Pay with Stripe
                            </>
                          )}
                        </button>
                      )}

                      {["pending_payment", "active", "past_due"].includes(
                        sub.status
                      ) && (
                        <button
                          type="button"
                          onClick={() => handleCancelSubscription(sub._id)}
                          disabled={cancellingId === sub._id}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-sm font-bold hover:bg-rose-100 disabled:opacity-60"
                        >
                          {cancellingId === sub._id ? (
                            <LoaderCircle className="w-4 h-4 animate-spin" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {/* Pending / Rejected care requests (no payment allowed!) */}
                {nonSubscriptionRequests.map((req) => (
                  <div
                    key={req._id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="text-lg font-extrabold text-slate-900">
                          {req.planId?.planName || "Care Plan"}
                          {req.planId?.price
                            ? ` — ₹${formatPrice(req.planId.price)}/mo`
                            : ""}
                        </h4>
                        {getStatusBadge(req.status)}
                      </div>
                      <p className="text-sm text-slate-600">
                        Caregiver:{" "}
                        <strong>{req.caregiverId?.fullName || "—"}</strong>
                        {req.elderlyId?.fullName && (
                          <>
                            {" "}• Elderly: <strong>{req.elderlyId.fullName}</strong>
                          </>
                        )}
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {req.status === "pending"
                          ? "Payment unlocks only after the caregiver accepts this request."
                          : "This request was rejected and cannot proceed to payment."}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Feature Comparison Table (dynamic from MongoDB plans) */}
          {plans.length > 0 && (
            <div className="bg-white rounded-3xl border-2 border-slate-200/80 p-6 sm:p-8 shadow-sm">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-5">
                Plan Feature Comparison
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-200 text-sm font-extrabold text-slate-700">
                      <th className="py-3.5 pr-4">Care Feature</th>
                      {plans.map((plan) => (
                        <th key={plan._id} className="py-3.5 pr-4 text-[#14532D]">
                          {plan.planName} (₹{formatPrice(plan.price)}/mo)
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-base">
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-slate-900">
                        Visits Per Day
                      </td>
                      {plans.map((plan) => (
                        <td key={plan._id} className="py-4 pr-4 text-slate-700 font-bold">
                          {plan.visitsPerDay} / day
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-slate-900">
                        Visit Duration
                      </td>
                      {plans.map((plan) => (
                        <td key={plan._id} className="py-4 pr-4 text-[#059669] font-bold">
                          {plan.visitDuration} minutes
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-slate-900">
                        Billing Cycle
                      </td>
                      {plans.map((plan) => (
                        <td key={plan._id} className="py-4 pr-4 text-slate-600 capitalize">
                          {plan.billingCycle || "monthly"}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
