import { Link } from "react-router-dom";
import {
  HeartHandshake,
  UserCheck,
  Stethoscope,
  Pill,
  Activity,
  CalendarClock,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import PageHeader from "../../Components/PageHeader";
import ServiceCard from "../../Components/ServiceCard";

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        <PageHeader
          badge="Comprehensive Care Services"
          title="Tailored Support for Every Stage of Senior Living"
          description="From daily personal assistance and medication reminders to scheduled home visits, doctor consultations, and family coordination."
          actionLabel="Get Started With CareConnect"
          actionTo="/register"
        />

        {/* All 7 Core Services */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              <ServiceCard
                icon={<HeartHandshake className="w-6 h-6" />}
                title="Elderly Daily Care"
                tag="Core Care"
                description="Compassionate assistance with morning hygiene, dressing, nutritious meal preparation, light housekeeping, and enriching daily companionship."
                highlight="Matched to personal routines & preferences"
                ctaLabel="Register for Daily Care"
                ctaTo="/register"
              />

              <ServiceCard
                icon={<UserCheck className="w-6 h-6" />}
                title="Caregiver Assistance"
                tag="Certified Staff"
                description="Dedicated support from vetted nurses and home aides for safe mobility, physical therapy exercises, post-hospital recovery, and memory care."
                highlight="100% background-checked professionals"
                ctaLabel="Meet Our Caregivers"
                ctaTo="/elderly/my-caregivers"
              />

              <ServiceCard
                icon={<Stethoscope className="w-6 h-6" />}
                title="Doctor Consultations"
                tag="Medical Access"
                description="Scheduled geriatric checkups, specialist referrals, and direct phone access to on-call doctors whenever urgent clinical questions arise."
                highlight="Includes Emergency Doctors Directory"
                ctaLabel="View Emergency Doctors"
                ctaTo="/elderly/emergency-doctors"
              />

              <ServiceCard
                icon={<Pill className="w-6 h-6" />}
                title="Medication Reminders"
                tag="Daily Adherence"
                description="Clear, structured morning, afternoon, and evening medication schedules with dosage notes visible to seniors, caregivers, and family."
                highlight="Organized prescription timelines"
                ctaLabel="Preview Care Schedule"
                ctaTo="/elderly/care-schedule"
              />

              <ServiceCard
                icon={<Activity className="w-6 h-6" />}
                title="Health Monitoring"
                tag="Wellness Tracking"
                description="Routine tracking of blood pressure, blood glucose, pulse, sleep quality, and mobility notes to catch changes early and keep doctors informed."
                highlight="Transparent daily health snapshots"
                ctaLabel="View Health Dashboard"
                ctaTo="/elderly/dashboard"
              />

              <ServiceCard
                icon={<CalendarClock className="w-6 h-6" />}
                title="Scheduled Home Visits"
                tag="Flexible Hours"
                description="Consistent weekly visit calendars ranging from two-hour wellness check-ins to full daytime or overnight caregiving coverage."
                highlight="Weekly & daily visit coordination"
                ctaLabel="View Caregiver Schedule"
                ctaTo="/caregiver/care-schedule"
              />

              <div className="md:col-span-2 lg:col-span-3">
                <div className="bg-gradient-to-r from-[#14532D] to-[#059669] rounded-3xl p-8 sm:p-10 text-white shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold uppercase tracking-wider text-emerald-100">
                      <Users className="w-3.5 h-3.5" />
                      Featured Service
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold">
                      Family Care Coordination
                    </h3>
                    <p className="text-emerald-50/90 text-base leading-relaxed">
                      Family members create their own CareConnect accounts and
                      connect directly with their elderly parent or relative.
                      Stay aligned on care schedules, assigned caregivers,
                      doctor appointments, and wellness highlights from
                      anywhere.
                    </p>
                    <div className="flex flex-wrap gap-5 pt-2 text-sm font-medium text-emerald-100">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                        Separate Senior &amp; Family Accounts
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                        Linked Family Directory
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                        Shared Care Calendar
                      </span>
                    </div>
                  </div>
                  <div className="lg:col-span-4 flex lg:justify-end">
                    <Link
                      to="/elderly/family-members"
                      className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white text-[#14532D] font-bold text-sm hover:bg-emerald-50 shadow-md transition-all"
                    >
                      Explore Family Connection
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
