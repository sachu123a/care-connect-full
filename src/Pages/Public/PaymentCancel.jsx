import { Link } from "react-router-dom";
import { XCircle, ArrowLeft } from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

export default function PaymentCancel({ type = "subscription" }) {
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

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal={portal} />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Payment Cancelled"
          subtitle="No charge was made to your account"
          userName={user?.userName || "Member"}
          userRole={portal === "family" ? "Family Member" : "Elderly Member"}
          avatar="/images/avatar-2.svg"
        />

        <main className="p-4 sm:p-8 max-w-3xl">
          <div className="bg-white rounded-3xl border-2 border-slate-200/90 p-8 sm:p-10 shadow-sm text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <XCircle className="w-10 h-10" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {type === "appointment"
                ? "Appointment Payment Cancelled"
                : "Subscription Payment Cancelled"}
            </h2>

            <p className="text-slate-600 max-w-xl mx-auto">
              You cancelled the Stripe Checkout process. Your{" "}
              {type === "appointment" ? "appointment" : "subscription request"}{" "}
              remains saved and you can complete payment anytime.
            </p>

            <div className="pt-4">
              <Link
                to={returnPath}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold hover:opacity-95"
              >
                <ArrowLeft className="w-4 h-4" />
                Return to{" "}
                {type === "appointment"
                  ? "Appointments"
                  : "Subscription Plans"}
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
