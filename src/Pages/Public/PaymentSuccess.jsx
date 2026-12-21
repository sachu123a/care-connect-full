import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  LoaderCircle,
  ArrowLeft,
} from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import { verifyCheckoutSessionAPI } from "../../Services/AllApi";

export default function PaymentSuccess({ type = "subscription" }) {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [statusData, setStatusData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  let user;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const portal = user?.role === "family" ? "family" : "elderly";
  const returnPath =
    type === "appointment"
      ? portal === "family"
        ? "/family/appointments"
        : "/elderly/book-appointment"
      : portal === "family"
      ? "/family/subscription-plans"
      : "/elderly/subscription-plans";

  useEffect(() => {
    let active = true;

    const verifyPayment = async () => {
      if (!sessionId) {
        if (active) {
          setError("Missing Stripe checkout session reference.");
          setLoading(false);
        }
        return;
      }

      try {
        // Backend retrieves & verifies session directly from Stripe (idempotent)
        const res = await verifyCheckoutSessionAPI(sessionId);
        if (!active) return;
        setStatusData(res.data);
      } catch (err) {
        if (!active) return;
        setError(
          err.response?.data?.message ||
            "Unable to verify payment status from the server."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    verifyPayment();

    return () => {
      active = false;
    };
  }, [sessionId]);

  const payment = statusData?.payment;
  const subscription = statusData?.subscription;
  const appointment = statusData?.appointment;

  const paymentStatus = payment?.paymentStatus || (statusData?.confirmed ? "successful" : "pending");
  const isSuccessful = Boolean(statusData?.confirmed) && paymentStatus === "successful";
  const isFailed = paymentStatus === "failed";

  const elderlyName =
    payment?.elderlyId?.fullName ||
    subscription?.elderlyId?.fullName ||
    appointment?.elderlyId?.fullName ||
    "—";

  const planOrService =
    type === "appointment"
      ? appointment?.appointmentType || "Individual Care Appointment"
      : payment?.planId?.planName ||
        subscription?.planId?.planName ||
        "Care Subscription";

  const caregiverName =
    payment?.caregiverId?.fullName ||
    subscription?.caregiverId?.fullName ||
    appointment?.caregiverId?.fullName ||
    "—";

  const amountPaid =
    payment?.amount ??
    (type === "appointment" ? appointment?.amount : subscription?.planId?.price) ??
    0;

  const currency = payment?.currency || "INR";
  const paymentDate = payment?.paymentDate
    ? new Date(payment.paymentDate).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  const transactionId =
    payment?.stripePaymentIntentId ||
    payment?.stripeInvoiceId ||
    payment?.stripeCheckoutSessionId ||
    sessionId ||
    "—";

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal={portal} />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title={
            type === "appointment"
              ? "Appointment Payment Status"
              : "Subscription Payment Status"
          }
          subtitle="Verified directly with Stripe and saved securely in CareConnect"
          userName={user?.userName || "Member"}
          userRole={portal === "family" ? "Family Member" : "Elderly Member"}
          avatar="/images/avatar-2.svg"
        />

        <main className="p-4 sm:p-8 max-w-3xl w-full">
          <div className="bg-white rounded-3xl border-2 border-slate-200/90 p-8 sm:p-10 shadow-sm space-y-6">
            {loading ? (
              <div className="text-center space-y-4 py-6">
                <LoaderCircle className="w-14 h-14 text-[#059669] animate-spin mx-auto" />
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Verifying Payment with Stripe...
                </h2>
                <p className="text-slate-600">
                  Confirming your payment directly with Stripe. Please wait a
                  moment.
                </p>
              </div>
            ) : error ? (
              <div className="text-center space-y-4 py-4">
                <AlertCircle className="w-14 h-14 text-rose-500 mx-auto" />
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Could Not Verify Payment
                </h2>
                <p className="text-rose-600 font-semibold">{error}</p>
              </div>
            ) : isSuccessful ? (
              <>
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#059669] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
                    PAYMENT SUCCESSFUL!
                  </h2>
                  <p className="text-slate-600 max-w-xl mx-auto">
                    {type === "appointment"
                      ? "Your CareConnect appointment payment has been verified and confirmed."
                      : "Your CareConnect subscription has been activated successfully."}
                  </p>
                </div>

                {/* Verified Payment Receipt Details */}
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Elderly Member
                    </p>
                    <p className="font-bold text-slate-900 mt-1">{elderlyName}</p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      {type === "appointment" ? "Appointment Type" : "Subscription Plan"}
                    </p>
                    <p className="font-bold text-slate-900 mt-1">{planOrService}</p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Assigned Caregiver
                    </p>
                    <p className="font-bold text-slate-900 mt-1">{caregiverName}</p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Amount Paid
                    </p>
                    <p className="font-extrabold text-[#14532D] mt-1">
                      {currency === "INR" ? "₹" : `${currency} `}
                      {Number(amountPaid).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Payment Date
                    </p>
                    <p className="font-semibold text-slate-800 mt-1">{paymentDate}</p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Transaction ID
                    </p>
                    <p className="font-mono text-xs text-slate-800 mt-1 break-all">
                      {transactionId}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Payment Status
                    </p>
                    <span className="inline-flex mt-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      Successful
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      {type === "appointment" ? "Appointment Status" : "Subscription Status"}
                    </p>
                    <span className="inline-flex mt-1 px-3 py-1 rounded-full bg-emerald-100 text-[#14532D] text-xs font-bold capitalize">
                      {type === "appointment"
                        ? "Paid"
                        : subscription?.status || "Active"}
                    </span>
                  </div>
                </div>
              </>
            ) : isFailed ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
                  <XCircle className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Payment Failed
                </h2>
                <p className="text-slate-600 max-w-xl mx-auto">
                  {payment?.failureReason ||
                    "Your payment could not be completed. Your subscription has not been activated."}
                </p>
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold">
                  Payment Status: Failed
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4 py-4">
                <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                  <Clock className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Payment Verification Pending
                </h2>
                <p className="text-slate-600 max-w-xl mx-auto">
                  Stripe reports this payment is still processing. Please refresh
                  this page in a few moments to check the updated status.
                </p>
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-sm font-bold capitalize">
                  Payment Status: {paymentStatus}
                </div>
              </div>
            )}

            <div className="pt-2 text-center">
              <Link
                to={returnPath}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold hover:opacity-95"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to{" "}
                {type === "appointment"
                  ? "Appointments"
                  : "Subscription Dashboard"}
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
