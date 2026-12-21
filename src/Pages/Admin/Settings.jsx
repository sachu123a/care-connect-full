import { Save, ShieldCheck, Bell, Globe } from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

export default function AdminSettings() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="admin" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Platform Settings"
          subtitle="Manage administrator profile, CareConnect site preferences, and notifications"
          userName="Marcus Sterling"
          userRole="Platform Administrator"
          avatar="/images/avatar-3.svg"
        />

        <main className="p-4 sm:p-8 space-y-7 max-w-5xl">
          {/* Admin Profile */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
              <img
                src="/images/avatar-3.svg"
                alt="Marcus Sterling"
                className="w-16 h-16 rounded-2xl border-2 border-emerald-100"
              />
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Admin Profile
                </h2>
                <p className="text-sm text-slate-500">
                  Marcus Sterling • Lead Operations Administrator
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Administrator Name
                </label>
                <input
                  type="text"
                  defaultValue="Marcus Sterling"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Admin Email
                </label>
                <input
                  type="email"
                  defaultValue="marcus@careconnect.health"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Website Settings */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <Globe className="w-5 h-5 text-[#059669]" />
              <h2 className="text-lg font-bold text-slate-900">
                Website Settings
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Platform Name
                </label>
                <input
                  type="text"
                  defaultValue="CareConnect — Elderly Care Platform"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Support Contact Phone
                </label>
                <input
                  type="text"
                  defaultValue="+1 (800) 555-0194"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <Bell className="w-5 h-5 text-[#059669]" />
              <h2 className="text-lg font-bold text-slate-900">
                Notification Preferences
              </h2>
            </div>

            <div className="divide-y divide-slate-100">
              <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    New Caregiver Verification Alerts
                  </p>
                  <p className="text-xs text-slate-500">
                    Receive summary alerts when caregivers submit credentials
                  </p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 accent-[#14532D] rounded"
                />
              </label>
              <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Family &amp; Senior Account Linking Updates
                  </p>
                  <p className="text-xs text-slate-500">
                    Track when new family members link to elderly profiles
                  </p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 accent-[#14532D] rounded"
                />
              </label>
              <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Weekly Revenue &amp; Appointment Digest
                  </p>
                  <p className="text-xs text-slate-500">
                    Receive Monday morning performance summaries
                  </p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 accent-[#14532D] rounded"
                />
              </label>
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#14532D]" />
              <h2 className="text-lg font-bold text-slate-900">
                Account Security Settings
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Two-Factor Authentication
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-900">
                  <option>Enabled (Authenticator App)</option>
                  <option>SMS Verification</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Session Timeout Policy
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-900">
                  <option>60 Minutes</option>
                  <option>30 Minutes</option>
                  <option>4 Hours</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold text-sm shadow-md hover:opacity-95"
              >
                <Save className="w-4 h-4" />
                Save Preferences
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
