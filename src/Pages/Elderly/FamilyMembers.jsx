import {
  Phone,
  Mail,
  Users,
  Link2,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Clock,
} from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

export default function ElderlyFamilyMembers() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="elderly" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          large={true}
          title="My Family Members"
          subtitle="Share your Family Connection Code so relatives can connect with their own independent accounts"
          userName="Arthur Jenkins"
          userRole="Elderly Member • Code: CC-ELD-2026-1024"
          avatar="/images/avatar-2.svg"
        />

        <main className="p-4 sm:p-8 space-y-7 max-w-6xl">
          {/* Prominent Family Connection Code Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-7 sm:p-8 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold uppercase tracking-wider text-emerald-100">
                  <Link2 className="w-4 h-4 text-emerald-200" />
                  Your Unique Family Connection Code
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  Share This Code With Your Family Members
                </h2>
                <p className="text-base text-emerald-50/95">
                  Family members register their own independent CareConnect
                  account and enter your code below to link with your care
                  profile—without ever needing your password.
                </p>
              </div>

              <div className="rounded-2xl bg-white text-[#14532D] p-5 shadow-md flex flex-col sm:flex-row items-center gap-4 shrink-0">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                    Family Connection Code
                  </p>
                  <p className="text-2xl font-extrabold tracking-wider mt-0.5 font-mono">
                    CC-ELD-2026-1024
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-bold text-[#14532D] hover:bg-emerald-100 transition-colors"
                >
                  <Copy className="w-4 h-4 text-[#059669]" />
                  Copy Code
                </button>
              </div>
            </div>
          </div>

          {/* Connected Family Member Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Family Member 1 */}
            <div className="bg-white rounded-3xl border-2 border-emerald-200 p-7 shadow-sm flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src="/images/avatar-4.svg"
                    alt="Sarah Jenkins"
                    className="w-20 h-20 rounded-2xl border-2 border-emerald-100 bg-emerald-50"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Connected
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                      Sarah Jenkins
                    </h3>
                    <p className="text-base font-bold text-[#059669]">
                      Daughter • Primary Contact
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 text-base text-slate-700 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <p className="flex items-center gap-2.5 font-semibold">
                    <Phone className="w-5 h-5 text-[#059669]" />
                    +1 (617) 555-0121
                  </p>
                  <p className="flex items-center gap-2.5 text-sm">
                    <Mail className="w-4 h-4 text-[#059669]" />
                    sarah.jenkins@familymail.com
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#14532D]">
                  <ShieldCheck className="w-4 h-4 text-[#059669]" />
                  Independent Family Account (CC-FAM-1184)
                </div>
              </div>

              <a
                href="tel:+16175550121"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#14532D] text-white font-bold text-base hover:bg-[#059669] transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Sarah
              </a>
            </div>

            {/* Family Member 2 */}
            <div className="bg-white rounded-3xl border-2 border-slate-200/80 p-7 shadow-sm flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src="/images/avatar-5.svg"
                    alt="David Jenkins"
                    className="w-20 h-20 rounded-2xl border-2 border-emerald-100 bg-emerald-50"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Connected
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                      David Jenkins
                    </h3>
                    <p className="text-base font-bold text-[#059669]">Son</p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 text-base text-slate-700 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <p className="flex items-center gap-2.5 font-semibold">
                    <Phone className="w-5 h-5 text-[#059669]" />
                    +1 (617) 555-0184
                  </p>
                  <p className="flex items-center gap-2.5 text-sm">
                    <Mail className="w-4 h-4 text-[#059669]" />
                    david.jenkins@familymail.com
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#14532D]">
                  <ShieldCheck className="w-4 h-4 text-[#059669]" />
                  Independent Family Account (CC-FAM-1209)
                </div>
              </div>

              <a
                href="tel:+16175550184"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-50 border-2 border-emerald-200 text-[#14532D] font-bold text-base hover:bg-emerald-100 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call David
              </a>
            </div>

            {/* Family Member 3 (Pending Connection Request Example) */}
            <div className="bg-white rounded-3xl border-2 border-amber-200 p-7 shadow-sm flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src="/images/avatar-1.svg"
                    alt="Clara Jenkins"
                    className="w-20 h-20 rounded-2xl border-2 border-amber-100 bg-amber-50"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      Pending Approval
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                      Clara Jenkins
                    </h3>
                    <p className="text-base font-bold text-[#059669]">Niece</p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 text-base text-slate-700 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <p className="flex items-center gap-2.5 font-semibold">
                    <Phone className="w-5 h-5 text-[#059669]" />
                    +1 (617) 555-0199
                  </p>
                  <p className="flex items-center gap-2.5 text-sm">
                    <Mail className="w-4 h-4 text-[#059669]" />
                    clara.j@familymail.com
                  </p>
                </div>

                <div className="mt-4 text-sm font-semibold text-amber-800">
                  Requested connection using code CC-ELD-2026-1024
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  type="button"
                  className="flex-1 px-4 py-3 rounded-xl bg-[#059669] text-white font-bold text-sm hover:bg-[#14532D]"
                >
                  Approve Link
                </button>
                <button
                  type="button"
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex items-center gap-4 text-base text-slate-700">
            <Users className="w-6 h-6 text-[#059669] shrink-0" />
            <p>
              Connected family members use their own{" "}
              <strong>Family Member Portal</strong> to view your schedules,
              appointments, and assigned caregivers.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
