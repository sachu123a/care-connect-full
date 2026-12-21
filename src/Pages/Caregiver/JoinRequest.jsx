import {
  UserPlus,
  UploadCloud,
  FileText,
  Image as ImageIcon,
  Clock,
  CheckCircle2,
  XCircle,
  Send,
  CircleDashed,
} from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

export default function CaregiverJoinRequest() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="caregiver" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="Caregiver Joining Request"
          subtitle="Apply to join CareConnect and submit your credentials for Admin verification"
          userName="Ananya Sharma, RN"
          userRole="Caregiver Applicant"
          avatar="/images/avatar-1.svg"
        />

        <main className="p-4 sm:p-8 max-w-5xl space-y-7">
          {/* Caregiver Joining Workflow Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-6 shadow-md">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-200 mb-3">
              <UserPlus className="w-4 h-4" />
              Caregiver Joining Workflow (Sent to Admin)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-center">
              <div className="rounded-xl bg-white/15 border border-white/20 p-3 font-semibold">
                1. Complete Joining Application
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-3 font-semibold">
                2. Submit Request to Admin
              </div>
              <div className="rounded-xl bg-white text-[#14532D] p-3 font-bold">
                3. Admin Reviews Request
              </div>
              <div className="rounded-xl bg-white/15 border border-white/20 p-3 font-semibold">
                4. Approved / Rejected
              </div>
            </div>
          </div>

          {/* Application Status Overview Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Application Status Tracker
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Your joining request is reviewed directly by the CareConnect
                  Admin team
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                Current Status: Pending Review
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5 text-xs font-semibold text-slate-500">
                <CircleDashed className="w-4 h-4 text-slate-400 shrink-0" />
                Not Submitted
              </div>
              <div className="p-3.5 rounded-xl bg-amber-50 border-2 border-amber-300 flex items-center gap-2.5 text-xs font-bold text-amber-900">
                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                Pending Review
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-2.5 text-xs font-semibold text-[#14532D]">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                Approved
              </div>
              <div className="p-3.5 rounded-xl bg-rose-50/60 border border-rose-200 flex items-center gap-2.5 text-xs font-semibold text-rose-700">
                <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                Rejected
              </div>
            </div>
          </div>

          {/* Caregiver Application Form UI */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-9 shadow-sm">
            <h2 className="text-xl font-extrabold text-slate-900">
              Caregiver Joining Application Form
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Provide your personal details, clinical qualifications, and
              experience. Submitting sends your request to the Admin dashboard.
            </p>

            <form className="mt-7 space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Ananya Sharma"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    defaultValue="ananya.sharma@caremail.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    defaultValue="+91 98204 51290"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Age
                  </label>
                  <input
                    type="text"
                    defaultValue="32"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Gender
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900">
                    <option>Female</option>
                    <option>Male</option>
                    <option>Non-binary / Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    defaultValue="48 Indiranagar 2nd Stage, Bengaluru"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                  />
                </div>
              </div>

              {/* Professional Credentials */}
              <div className="pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Qualification
                  </label>
                  <input
                    type="text"
                    defaultValue="B.Sc. Nursing (Registered Nurse)"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Years of Experience
                  </label>
                  <input
                    type="text"
                    defaultValue="7 Years"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Specialization
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900">
                    <option>Geriatric &amp; Dementia Care</option>
                    <option>Post-Surgery Mobility Support</option>
                    <option>Medication &amp; Chronic Wellness</option>
                    <option>Daily Living Companionship</option>
                  </select>
                </div>
              </div>

              {/* Experience & Introduction */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Previous Work Experience
                  </label>
                  <textarea
                    rows="4"
                    defaultValue="5 years at Apollo HomeHealth as Senior Geriatric Nurse; 2 years at Sunrise Assisted Living overseeing daily vitals and medication routines."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Personal Introduction
                  </label>
                  <textarea
                    rows="4"
                    defaultValue="Passionate about respectful, patient-centered elderly care and keeping families warmly informed after every visit."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900"
                  />
                </div>
              </div>

              {/* Upload UI Elements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50/40 p-5 text-center space-y-2">
                  <div className="w-11 h-11 rounded-xl bg-white text-[#059669] flex items-center justify-center mx-auto shadow-sm">
                    <FileText className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    Resume / Certification Upload
                  </p>
                  <p className="text-xs text-slate-500">
                    PDF or DOCX up to 5 MB • Selected: Ananya_Sharma_RN.pdf
                  </p>
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-[#14532D] cursor-pointer hover:bg-emerald-50">
                    <UploadCloud className="w-4 h-4 text-[#059669]" />
                    Choose Resume File
                    <input type="file" className="sr-only" />
                  </label>
                </div>

                <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 p-5 text-center space-y-2">
                  <div className="w-11 h-11 rounded-xl bg-white text-[#14532D] flex items-center justify-center mx-auto shadow-sm">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    Profile Photo Upload
                  </p>
                  <p className="text-xs text-slate-500">
                    JPG or PNG portrait • Selected: profile-portrait.png
                  </p>
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer hover:bg-slate-100">
                    <UploadCloud className="w-4 h-4 text-[#059669]" />
                    Upload Profile Photo
                    <input type="file" className="sr-only" />
                  </label>
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold text-sm shadow-md hover:opacity-95"
                >
                  <Send className="w-4 h-4" />
                  Submit Joining Request to Admin
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
