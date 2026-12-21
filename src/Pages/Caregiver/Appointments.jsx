import {
  Calendar,
  Clock,
  MapPin,
  Check,
  X,
  FileText,
  UserCheck,
} from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

export default function CaregiverAppointments() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="caregiver" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Appointment Requests & Visits"
          subtitle="Review incoming appointment requests booked by elderly members and manage accepted visits"
          userName="Maya Lin, RN"
          userRole="Certified Senior Caregiver"
          avatar="/images/avatar-1.svg"
        />

        <main className="p-4 sm:p-8 space-y-8">
          {/* Appointment Workflow Strip */}
          <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-6 shadow-md">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-200 mb-3">
              Appointment Request Workflow
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 text-xs text-center">
              <div className="rounded-xl bg-white/15 border border-white/20 p-2.5 font-semibold">
                1. Elderly Books Appointment
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-2.5 font-semibold">
                2. Request Created
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-2.5 font-semibold">
                3. Appears Here
              </div>
              <div className="rounded-xl bg-white text-[#14532D] p-2.5 font-bold">
                4. Caregiver Reviews
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-2.5 font-semibold">
                5. Accept / Reject
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-2.5 font-semibold">
                6. Shared with Family
              </div>
            </div>
          </div>

          {/* Pending Appointment Requests from Elderly Users */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Pending Appointment Requests (From Elderly Members)
              </h2>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                2 Pending Review
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pending Request 1 */}
              <div className="bg-white rounded-2xl border-2 border-amber-200 p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/avatar-2.svg"
                      alt="Arthur Jenkins"
                      className="w-12 h-12 rounded-xl border border-emerald-100"
                    />
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                        Health Checkup
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">
                        Arthur Jenkins (Age 78)
                      </h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                    Pending
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#059669]" />
                    <strong>Date:</strong> Nov 28, 2026
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#059669]" />
                    <strong>Time:</strong> 10:00 AM
                  </p>
                  <p className="sm:col-span-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#059669]" />
                    <strong>Location:</strong> 742 Evergreen Terrace, Brookline
                  </p>
                </div>

                <div className="space-y-1.5 text-sm text-slate-700">
                  <p>
                    <strong>Reason:</strong> Check morning blood pressure and
                    review weekly hydration.
                  </p>
                  <p className="text-xs text-slate-500 flex items-start gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#059669] mt-0.5 shrink-0" />
                    <span>
                      <strong>Additional Notes:</strong> Daughter Sarah Jenkins
                      asked to share reading summary afterward.
                    </span>
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] text-white text-sm font-bold hover:bg-[#14532D] transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    Accept Request
                  </button>
                  <button
                    type="button"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-sm font-bold hover:bg-rose-100 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Reject Request
                  </button>
                </div>
              </div>

              {/* Pending Request 2 */}
              <div className="bg-white rounded-2xl border-2 border-amber-200 p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/avatar-4.svg"
                      alt="Margaret Holloway"
                      className="w-12 h-12 rounded-xl border border-emerald-100"
                    />
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                        Medication Assistance
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">
                        Margaret Holloway (Age 82)
                      </h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                    Pending
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#059669]" />
                    <strong>Date:</strong> Nov 29, 2026
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#059669]" />
                    <strong>Time:</strong> 04:00 PM
                  </p>
                  <p className="sm:col-span-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#059669]" />
                    <strong>Location:</strong> 215 Huron Ave, Cambridge
                  </p>
                </div>

                <div className="space-y-1.5 text-sm text-slate-700">
                  <p>
                    <strong>Reason:</strong> Weekly pillbox refill and blood
                    sugar monitoring before dinner.
                  </p>
                  <p className="text-xs text-slate-500 flex items-start gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#059669] mt-0.5 shrink-0" />
                    <span>
                      <strong>Additional Notes:</strong> Please bring fresh
                      prescription checklist printout.
                    </span>
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] text-white text-sm font-bold hover:bg-[#14532D] transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    Accept Request
                  </button>
                  <button
                    type="button"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-sm font-bold hover:bg-rose-100 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Reject Request
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Accepted, Rejected & Completed Appointments History */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#059669]" />
              Accepted, Completed &amp; Rejected Appointment Requests
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <th className="py-3.5 pr-4">Elderly Member</th>
                    <th className="py-3.5 pr-4">Appointment Type</th>
                    <th className="py-3.5 pr-4">Date &amp; Time</th>
                    <th className="py-3.5 pr-4">Location</th>
                    <th className="py-3.5 pr-4">Reason &amp; Notes</th>
                    <th className="py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  <tr>
                    <td className="py-4 pr-4 font-bold text-slate-900">
                      Eleanor Vance
                    </td>
                    <td className="py-4 pr-4 text-slate-700">
                      Regular Care Visit
                    </td>
                    <td className="py-4 pr-4 text-slate-600">
                      Nov 26, 2026 • 01:30 PM
                    </td>
                    <td className="py-4 pr-4 text-slate-600">
                      18 Linden Lane, Wellesley
                    </td>
                    <td className="py-4 pr-4 text-xs text-slate-600">
                      Memory cards &amp; afternoon hydration check
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        Accepted
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="py-4 pr-4 font-bold text-slate-900">
                      Arthur Jenkins
                    </td>
                    <td className="py-4 pr-4 text-slate-700">
                      Doctor Consultation Escort
                    </td>
                    <td className="py-4 pr-4 text-slate-600">
                      Nov 27, 2026 • 10:30 AM
                    </td>
                    <td className="py-4 pr-4 text-slate-600">
                      Meadowbrook Clinic
                    </td>
                    <td className="py-4 pr-4 text-xs text-slate-600">
                      Accompany for Dr. Vance cardiology review
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        Accepted
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="py-4 pr-4 font-bold text-slate-900">
                      Arthur Jenkins
                    </td>
                    <td className="py-4 pr-4 text-slate-700">
                      Personal Assistance
                    </td>
                    <td className="py-4 pr-4 text-slate-600">
                      Nov 26, 2026 • 08:30 AM
                    </td>
                    <td className="py-4 pr-4 text-slate-600">
                      742 Evergreen Terrace
                    </td>
                    <td className="py-4 pr-4 text-xs text-slate-600">
                      Morning breakfast &amp; vital sign log
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                        Completed
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="py-4 pr-4 font-bold text-slate-900">
                      Robert Chen
                    </td>
                    <td className="py-4 pr-4 text-slate-700">
                      Regular Care Visit
                    </td>
                    <td className="py-4 pr-4 text-slate-600">
                      Nov 25, 2026 • 07:00 PM
                    </td>
                    <td className="py-4 pr-4 text-slate-600">
                      94 Walnut St, Newton
                    </td>
                    <td className="py-4 pr-4 text-xs text-slate-600">
                      Late evening slot conflicted with shift; rescheduled
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">
                        Rejected
                      </span>
                    </td>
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
