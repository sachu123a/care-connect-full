import { Stethoscope, PhoneCall } from "lucide-react";
import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import EmergencyDoctorCard from "../../Components/EmergencyDoctorCard";

export default function ElderlyEmergencyDoctors() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="elderly" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          large={true}
          title="Emergency Doctors Directory"
          subtitle="Direct access to available on-call physicians, clinics, and phone numbers"
          userName="Arthur Jenkins"
          userRole="Elderly Member • ID: CC-ELD-4092"
          avatar="/images/avatar-2.svg"
        />

        <main className="p-4 sm:p-8 space-y-7">
          {/* Calm, Clear Guidance Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-6 sm:p-8 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Stethoscope className="w-7 h-7 text-emerald-200" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold">
                  Available Emergency Doctors On Call
                </h2>
                <p className="text-base text-emerald-50/95 mt-1">
                  Select a physician below to view hospital affiliation,
                  consultation hours, and tap <strong>Call Doctor</strong> to
                  reach their direct clinic line.
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-sm font-bold shrink-0">
              <PhoneCall className="w-4 h-4 text-emerald-200" />
              4 Doctors Currently Available
            </div>
          </div>

          {/* Emergency Doctors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <EmergencyDoctorCard
              image="/images/avatar-3.svg"
              name="Dr. Robert Vance, MD"
              specialization="Geriatric & Primary Care Medicine"
              hospital="Meadowbrook Senior Medical Center"
              phone="+1 (617) 555-0142"
              availability="Available Now"
              consultationInfo="24/7 Senior Urgent Consultation • Phone & Video Guidance • Primary Physician for Arthur Jenkins"
            />

            <EmergencyDoctorCard
              image="/images/avatar-6.svg"
              name="Dr. Priya Nair, MD"
              specialization="Cardiology & Blood Pressure Care"
              hospital="Beacon Heart & Vascular Institute"
              phone="+1 (617) 555-0188"
              availability="Available Now"
              consultationInfo="Daily On-Call Cardiac Line (7:00 AM – 11:00 PM) • Medication & Blood Pressure Advice"
            />

            <EmergencyDoctorCard
              image="/images/avatar-2.svg"
              name="Dr. Samuel Brooks, MD"
              specialization="Internal & Acute Care Physician"
              hospital="Harborview General Hospital"
              phone="+1 (617) 555-0165"
              availability="On Call Today"
              consultationInfo="Same-Day Acute Symptom Review • Direct Nurse & Physician Desk"
            />

            <EmergencyDoctorCard
              image="/images/avatar-4.svg"
              name="Dr. Hannah Patel, MD"
              specialization="Neurology & Memory Care"
              hospital="New England Senior Neurology Clinic"
              phone="+1 (617) 555-0179"
              availability="Available Until 9:00 PM"
              availabilityClass="bg-amber-50 text-amber-800 border-amber-200"
              consultationInfo="Cognitive & Medication Interaction Consultations • Family Conference Calls Welcome"
            />
          </div>
        </main>
      </div>
    </div>
  );
}
