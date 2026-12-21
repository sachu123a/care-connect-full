import { BarChart3, Users, Award, TrendingUp } from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import StatCard from "../../Components/StatCard";

export default function AdminReports() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="admin" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Analytics & Reports"
          subtitle="User growth, appointment completion metrics, caregiver performance, and revenue summary"
          userName="Marcus Sterling"
          userRole="Platform Administrator"
          avatar="/images/avatar-3.svg"
        />

        <main className="p-4 sm:p-8 space-y-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              title="Annualized Revenue"
              value="$2.21M"
              badge="+24%"
              subtitle="Projected 2026 run-rate"
              icon={<TrendingUp className="w-6 h-6" />}
            />
            <StatCard
              title="Appointment Fulfillment"
              value="98.9%"
              subtitle="3,600 of 3,640 completed"
              icon={<BarChart3 className="w-6 h-6" />}
            />
            <StatCard
              title="Family Engagement"
              value="94.2%"
              subtitle="Weekly active family logins"
              icon={<Users className="w-6 h-6" />}
            />
            <StatCard
              title="Top Caregiver Score"
              value="4.98 ★"
              subtitle="Elena Morales, LPN"
              icon={<Award className="w-6 h-6" />}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Statistics */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  User Statistics by Role
                </h2>
                <p className="text-xs text-slate-500">
                  Distribution across 14,820 registered CareConnect accounts
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm font-semibold mb-1.5">
                    <span className="text-slate-700">
                      Elderly Members (9,120)
                    </span>
                    <span className="text-[#14532D]">61.5%</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-100">
                    <div className="h-3 rounded-full bg-[#14532D] w-3/5" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold mb-1.5">
                    <span className="text-slate-700">
                      Caregivers (2,840)
                    </span>
                    <span className="text-[#059669]">19.2%</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-100">
                    <div className="h-3 rounded-full bg-[#059669] w-1/5" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold mb-1.5">
                    <span className="text-slate-700">
                      Connected Family Members (2,812)
                    </span>
                    <span className="text-emerald-700">19.0%</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-100">
                    <div className="h-3 rounded-full bg-emerald-400 w-1/5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Appointment Reports */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Appointment Reports Summary
                </h2>
                <p className="text-xs text-slate-500">
                  Monthly breakdown by service category
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
                  <p className="text-xs font-bold uppercase text-[#059669]">
                    Home Care Visits
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">
                    2,720
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    99.4% completed on schedule
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Doctor Consultations
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">
                    920
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Avg wait time under 8 mins
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Medication Reviews
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">
                    1,480
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Verified with pharmacy logs
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
                  <p className="text-xs font-bold uppercase text-[#14532D]">
                    Family Summaries Sent
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">
                    8,940
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Shared automatically post-visit
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Caregiver Performance Table */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              Top Caregiver Performance &amp; Revenue Overview
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <th className="py-3 pr-4">Caregiver</th>
                    <th className="py-3 pr-4">Completed Visits</th>
                    <th className="py-3 pr-4">Punctuality</th>
                    <th className="py-3 pr-4">Family Rating</th>
                    <th className="py-3">Care Plan Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  <tr>
                    <td className="py-3.5 pr-4 font-bold text-slate-900">
                      Elena Morales, LPN
                    </td>
                    <td className="py-3.5 pr-4 text-slate-700">142 Visits</td>
                    <td className="py-3.5 pr-4 text-[#059669] font-semibold">
                      100%
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-amber-600">
                      4.98 ★
                    </td>
                    <td className="py-3.5 font-bold text-slate-900">$14,200</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-bold text-slate-900">
                      Maya Lin, RN
                    </td>
                    <td className="py-3.5 pr-4 text-slate-700">136 Visits</td>
                    <td className="py-3.5 pr-4 text-[#059669] font-semibold">
                      99.3%
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-amber-600">
                      4.95 ★
                    </td>
                    <td className="py-3.5 font-bold text-slate-900">$13,850</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-bold text-slate-900">
                      David Okafor, CNA
                    </td>
                    <td className="py-3.5 pr-4 text-slate-700">128 Visits</td>
                    <td className="py-3.5 pr-4 text-[#059669] font-semibold">
                      98.9%
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-amber-600">
                      4.92 ★
                    </td>
                    <td className="py-3.5 font-bold text-slate-900">$11,940</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
