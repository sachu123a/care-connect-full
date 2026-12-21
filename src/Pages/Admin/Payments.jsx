import { useEffect, useState } from "react";
import {
  CreditCard,
  DollarSign,
  CheckCircle2,
  Clock,
  XCircle,
  LoaderCircle,
  AlertCircle,
  Search,
  Eye,
  X,
} from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import StatCard from "../../Components/StatCard";
import {
  getAllSubscriptionsForAdminAPI,
  getAllPaymentsForAdminAPI,
  getPaymentDetailsAPI,
} from "../../Services/AllApi";

export default function AdminPayments() {
  const [stats, setStats] = useState(null);
  const [plans, setPlans] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtering, setFiltering] = useState(false);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const [selectedPayment, setSelectedPayment] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");

  const fetchOverview = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getAllSubscriptionsForAdminAPI();
      setStats(res.data?.stats || null);
      setPlans(res.data?.planBreakdown || []);
      setPayments(res.data?.payments || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load payments and subscriptions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    const load = async () => {
      try {
        const res = await getAllSubscriptionsForAdminAPI();
        if (ignore) return;
        setStats(res.data?.stats || null);
        setPlans(res.data?.planBreakdown || []);
        setPayments(res.data?.payments || []);
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
              "Unable to load payments and subscriptions."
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
  }, []);

  const handleApplyFilters = async (nextStatus = statusFilter, nextType = typeFilter, nextSearch = searchTerm) => {
    try {
      setFiltering(true);
      setError("");

      const res = await getAllPaymentsForAdminAPI({
        status: nextStatus,
        type: nextType,
        search: nextSearch,
      });
      setPayments(res.data?.payments || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to filter payment records."
      );
    } finally {
      setFiltering(false);
    }
  };

  const handleInspectPayment = async (paymentId) => {
    try {
      setDetailLoading(true);
      setDetailError("");
      setSelectedPayment({ _id: paymentId });

      const res = await getPaymentDetailsAPI(paymentId);
      setSelectedPayment(res.data?.payment || null);
    } catch (err) {
      setDetailError(
        err.response?.data?.message || "Unable to load payment details."
      );
    } finally {
      setDetailLoading(false);
    }
  };

  const formatPrice = (val, currency = "INR") =>
    `${currency === "INR" ? "₹" : `${currency} `}${Number(val || 0).toLocaleString("en-IN")}`;

  const formatDate = (dateVal) => {
    if (!dateVal) return "—";
    return new Date(dateVal).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getBadgeClass = (status) => {
    if (status === "successful" || status === "active" || status === "paid") {
      return "bg-emerald-100 text-emerald-800";
    }
    if (status === "pending" || status === "pending_payment") {
      return "bg-amber-50 text-amber-700";
    }
    if (status === "failed" || status === "past_due") {
      return "bg-rose-50 text-rose-700";
    }
    if (status === "refunded") {
      return "bg-blue-50 text-blue-700";
    }
    return "bg-slate-100 text-slate-700";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="admin" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Payments & Subscriptions"
          subtitle="Monitor verified Stripe payments, subscriptions, and live platform revenue"
          userName="Admin"
          userRole="Platform Administrator"
          avatar="/images/avatar-3.svg"
        />

        <main className="p-4 sm:p-8 space-y-7">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <LoaderCircle className="animate-spin text-[#059669]" size={35} />
              <span className="ml-3 text-slate-600 font-medium">
                Loading payment records...
              </span>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-red-700 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
              <button
                onClick={fetchOverview}
                className="ml-auto font-bold underline"
              >
                Retry
              </button>
            </div>
          ) : (
            <>
              {/* Real Dashboard Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <StatCard
                  title="Total Revenue"
                  value={formatPrice(stats?.totalRevenue)}
                  subtitle="From successful payments"
                  icon={<DollarSign className="w-6 h-6" />}
                />
                <StatCard
                  title="Successful Payments"
                  value={stats?.totalSuccessfulPayments || 0}
                  subtitle="Verified via Stripe"
                  icon={<CheckCircle2 className="w-6 h-6" />}
                />
                <StatCard
                  title="Pending Payments"
                  value={stats?.pendingPayments || 0}
                  badgeClass="bg-amber-50 text-amber-700 border-amber-200"
                  subtitle="Awaiting confirmation"
                  icon={<Clock className="w-6 h-6" />}
                />
                <StatCard
                  title="Failed Payments"
                  value={stats?.failedPayments || 0}
                  iconWrapClass="bg-rose-50 text-rose-600"
                  subtitle="Unsuccessful attempts"
                  icon={<XCircle className="w-6 h-6" />}
                />
                <StatCard
                  title="Active Subscriptions"
                  value={stats?.activeSubscriptions || 0}
                  subtitle={`MRR: ${formatPrice(stats?.monthlyRecurringRevenue)}`}
                  icon={<CreditCard className="w-6 h-6" />}
                />
              </div>

              {/* Subscription Tiers Summary */}
              {plans.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {plans.map((plan, index) => {
                    const isFeatured = index === 1;
                    return (
                      <div
                        key={plan._id}
                        className={
                          isFeatured
                            ? "bg-gradient-to-br from-[#14532D] to-[#059669] rounded-2xl p-6 text-white shadow-md"
                            : "bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm"
                        }
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-bold uppercase tracking-wider ${
                              isFeatured ? "text-emerald-200" : "text-[#059669]"
                            }`}
                          >
                            {plan.planName}
                          </span>
                          {isFeatured && (
                            <span className="px-2.5 py-0.5 rounded-full bg-white text-[#14532D] text-[10px] font-extrabold uppercase">
                              Recommended
                            </span>
                          )}
                        </div>
                        <h3
                          className={`text-2xl font-extrabold mt-1 ${
                            isFeatured ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {formatPrice(plan.price)}{" "}
                          <span
                            className={`text-sm font-medium ${
                              isFeatured ? "text-emerald-100" : "text-slate-500"
                            }`}
                          >
                            / month
                          </span>
                        </h3>
                        <p
                          className={`text-sm mt-2 ${
                            isFeatured ? "text-emerald-50/90" : "text-slate-600"
                          }`}
                        >
                          {plan.description}
                        </p>
                        <p
                          className={`mt-4 text-xs font-bold ${
                            isFeatured ? "text-emerald-200" : "text-[#14532D]"
                          }`}
                        >
                          {plan.activeSubscribers} Active Subscriber(s) •{" "}
                          {plan.visitsPerDay} visit(s)/day • {plan.visitDuration} min
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Verified Payment Records Table */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Payment Records
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Live Stripe payment history stored in MongoDB.
                    </p>
                  </div>

                  {/* Search & Filters */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleApplyFilters();
                        }}
                        placeholder="Search member, caregiver, ID..."
                        className="pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#059669] w-56"
                      />
                    </div>

                    <select
                      value={statusFilter}
                      onChange={(e) => {
                        setStatusFilter(e.target.value);
                        handleApplyFilters(e.target.value, typeFilter, searchTerm);
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-[#059669]"
                    >
                      <option value="">All Statuses</option>
                      <option value="successful">Successful</option>
                      <option value="pending">Pending</option>
                      <option value="failed">Failed</option>
                      <option value="refunded">Refunded</option>
                    </select>

                    <select
                      value={typeFilter}
                      onChange={(e) => {
                        setTypeFilter(e.target.value);
                        handleApplyFilters(statusFilter, e.target.value, searchTerm);
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-[#059669]"
                    >
                      <option value="">All Types</option>
                      <option value="subscription">Subscription</option>
                      <option value="appointment">Appointment</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => handleApplyFilters()}
                      disabled={filtering}
                      className="px-4 py-2 rounded-xl bg-[#14532D] text-white text-sm font-semibold hover:bg-[#059669] disabled:opacity-60"
                    >
                      {filtering ? "Filtering..." : "Search"}
                    </button>
                  </div>
                </div>

                {payments.length === 0 ? (
                  <p className="text-sm text-slate-500 py-6 text-center">
                    No matching payment records found.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[1100px]">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-400">
                          <th className="py-3.5 pr-4">Payment ID</th>
                          <th className="py-3.5 pr-4">Elderly Member</th>
                          <th className="py-3.5 pr-4">Paid By</th>
                          <th className="py-3.5 pr-4">Caregiver</th>
                          <th className="py-3.5 pr-4">Plan / Type</th>
                          <th className="py-3.5 pr-4">Amount</th>
                          <th className="py-3.5 pr-4">Currency</th>
                          <th className="py-3.5 pr-4">Payment Date</th>
                          <th className="py-3.5 pr-4">Session ID</th>
                          <th className="py-3.5 pr-4">Payment Intent</th>
                          <th className="py-3.5 pr-4">Subscription ID</th>
                          <th className="py-3.5 pr-4">Status</th>
                          <th className="py-3.5">Details</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {payments.map((p) => (
                          <tr key={p._id} className="hover:bg-slate-50/70">
                            <td className="py-3.5 pr-4 font-mono text-slate-700">
                              {String(p._id).slice(-8)}
                            </td>
                            <td className="py-3.5 pr-4 font-bold text-slate-900">
                              {p.elderlyId?.fullName || "—"}
                            </td>
                            <td className="py-3.5 pr-4 text-slate-700">
                              {p.paidBy?.userName || p.requestedBy?.userName || "—"}
                            </td>
                            <td className="py-3.5 pr-4 text-slate-700">
                              {p.caregiverId?.fullName || "—"}
                            </td>
                            <td className="py-3.5 pr-4 text-slate-600">
                              {p.planId?.planName ||
                                p.careRequestId?.appointmentType ||
                                p.paymentType}
                            </td>
                            <td className="py-3.5 pr-4 font-bold text-slate-900">
                              {formatPrice(p.amount, p.currency)}
                            </td>
                            <td className="py-3.5 pr-4 text-slate-600">
                              {p.currency || "INR"}
                            </td>
                            <td className="py-3.5 pr-4 text-slate-500 whitespace-nowrap">
                              {formatDate(p.paymentDate)}
                            </td>
                            <td className="py-3.5 pr-4 font-mono text-slate-600 max-w-[140px] truncate" title={p.stripeCheckoutSessionId || ""}>
                              {p.stripeCheckoutSessionId || "—"}
                            </td>
                            <td className="py-3.5 pr-4 font-mono text-slate-600 max-w-[140px] truncate" title={p.stripePaymentIntentId || ""}>
                              {p.stripePaymentIntentId || "—"}
                            </td>
                            <td className="py-3.5 pr-4 font-mono text-slate-600 max-w-[140px] truncate" title={p.stripeSubscriptionId || ""}>
                              {p.stripeSubscriptionId || "—"}
                            </td>
                            <td className="py-3.5 pr-4">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[11px] font-bold capitalize ${getBadgeClass(
                                  p.paymentStatus
                                )}`}
                              >
                                {p.paymentStatus}
                              </span>
                            </td>
                            <td className="py-3.5">
                              <button
                                type="button"
                                onClick={() => handleInspectPayment(p._id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-[#14532D] font-bold hover:bg-emerald-100"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>

      {/* Inspect Payment Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#14532D]">
                  Payment Details
                </h3>
                <p className="text-xs font-mono text-slate-500 mt-1">
                  ID: {selectedPayment._id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPayment(null)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {detailLoading ? (
              <div className="py-10 text-center">
                <LoaderCircle className="w-8 h-8 animate-spin text-[#059669] mx-auto" />
              </div>
            ) : detailError ? (
              <p className="text-rose-600 text-sm font-semibold">{detailError}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-xl bg-slate-50">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Elderly Member
                  </p>
                  <p className="font-bold text-slate-900 mt-1">
                    {selectedPayment.elderlyId?.fullName || "—"}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Paid By
                  </p>
                  <p className="font-bold text-slate-900 mt-1">
                    {selectedPayment.paidBy?.userName ||
                      selectedPayment.requestedBy?.userName ||
                      "—"}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Assigned Caregiver
                  </p>
                  <p className="font-bold text-slate-900 mt-1">
                    {selectedPayment.caregiverId?.fullName || "—"}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Plan / Type
                  </p>
                  <p className="font-bold text-slate-900 mt-1 capitalize">
                    {selectedPayment.planId?.planName ||
                      selectedPayment.careRequestId?.appointmentType ||
                      selectedPayment.paymentType}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Amount
                  </p>
                  <p className="font-extrabold text-[#14532D] mt-1">
                    {formatPrice(selectedPayment.amount, selectedPayment.currency)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Payment Status
                  </p>
                  <span
                    className={`inline-flex mt-1 px-2.5 py-1 rounded-full text-xs font-bold capitalize ${getBadgeClass(
                      selectedPayment.paymentStatus
                    )}`}
                  >
                    {selectedPayment.paymentStatus}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 sm:col-span-2">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Stripe Checkout Session ID
                  </p>
                  <p className="font-mono text-xs text-slate-800 mt-1 break-all">
                    {selectedPayment.stripeCheckoutSessionId || "—"}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 sm:col-span-2">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Stripe Payment Intent ID
                  </p>
                  <p className="font-mono text-xs text-slate-800 mt-1 break-all">
                    {selectedPayment.stripePaymentIntentId || "—"}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 sm:col-span-2">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Stripe Subscription ID
                  </p>
                  <p className="font-mono text-xs text-slate-800 mt-1 break-all">
                    {selectedPayment.stripeSubscriptionId || "—"}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Payment Date
                  </p>
                  <p className="font-semibold text-slate-800 mt-1">
                    {formatDate(selectedPayment.paymentDate)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Verification Source
                  </p>
                  <p className="font-semibold text-slate-800 mt-1 capitalize">
                    {(selectedPayment.verificationSource || "—").replace("_", " ")}
                  </p>
                </div>
                {selectedPayment.failureReason && (
                  <div className="p-3.5 rounded-xl bg-rose-50 sm:col-span-2">
                    <p className="text-xs font-bold uppercase text-rose-700">
                      Failure Reason
                    </p>
                    <p className="text-rose-700 mt-1">
                      {selectedPayment.failureReason}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
