import { Link } from "react-router-dom";
import {
  ArrowRight,
  HeartHandshake,
  Stethoscope,
  Pill,
  Activity,
  Home as HomeIcon,
  Users,
  ShieldCheck,
  CheckCircle2,
  CalendarCheck,
  Sparkles,
  PhoneCall,
} from "lucide-react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import SectionTitle from "../../Components/SectionTitle";
import ServiceCard from "../../Components/ServiceCard";
import CaregiverCard from "../../Components/CaregiverCard";
import EmergencyDoctorCard from "../../Components/EmergencyDoctorCard";
import TestimonialCard from "../../Components/TestimonialCard";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-[#F8FAFC] to-white pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-7">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-[#14532D] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#059669]" />
                  Modern Elderly Care &amp; Family Coordination
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                  Compassionate Care,{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14532D] to-[#059669]">
                    Connected Together.
                  </span>
                </h1>

                <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                  CareConnect brings seniors, family members, dedicated
                  caregivers, and on-call doctors into one calm, transparent
                  workspace—making daily routines, medication schedules, and
                  home visits effortless to follow.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold text-base shadow-lg shadow-emerald-900/20 hover:opacity-95 transition-all"
                  >
                    Get Started
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white text-[#14532D] font-bold text-base border border-slate-200 shadow-sm hover:bg-emerald-50 hover:border-emerald-200 transition-all"
                  >
                    Explore Services
                  </Link>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-6 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                    <span>Background-Verified Caregivers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                    <span>Shared Family Visibility</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                    <span>Direct Doctor Access</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-3xl bg-white p-3 sm:p-4 border border-emerald-100 shadow-xl shadow-emerald-950/5">
                  <img
                    src="/images/hero-care.svg"
                    alt="CareConnect Elderly Care and Family Connection Dashboard"
                    className="w-full h-auto rounded-2xl object-cover"
                  />
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-emerald-50/90 border border-emerald-200/70 p-3.5 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#14532D] text-white flex items-center justify-center shrink-0">
                        <CalendarCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500">
                          Today&apos;s Adherence
                        </p>
                        <p className="text-sm font-extrabold text-[#14532D]">
                          99.2% On-Time Care
                        </p>
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#059669] text-white flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500">
                          Family Sync
                        </p>
                        <p className="text-sm font-extrabold text-slate-900">
                          Real-Time Updates
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-12 bg-[#14532D] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  14,500+
                </p>
                <p className="text-sm font-medium text-emerald-200">
                  Seniors Supported Daily
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  2,800+
                </p>
                <p className="text-sm font-medium text-emerald-200">
                  Certified Caregivers
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  32,000+
                </p>
                <p className="text-sm font-medium text-emerald-200">
                  Connected Family Members
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-emerald-300">
                  98.7%
                </p>
                <p className="text-sm font-medium text-emerald-200">
                  Family Satisfaction Rate
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Services Section */}
        <section className="py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              eyebrow="Our Care Services"
              title="Thoughtful Support Designed Around Daily Dignity"
              subtitle="Every care plan combines hands-on personal assistance, proactive health tracking, and clear communication with loved ones."
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServiceCard
                icon={<HeartHandshake className="w-6 h-6" />}
                title="Elderly Daily Care"
                tag="Most Popular"
                description="Warm, respectful assistance with morning routines, meal preparation, hydration, mobility, and companionship at home."
                highlight="Personalized daily activity plans"
                ctaTo="/services"
              />
              <ServiceCard
                icon={<Pill className="w-6 h-6" />}
                title="Medication Reminders"
                description="Structured morning, afternoon, and evening medication tracking so seniors and family members never miss a dose."
                highlight="Clear dosage & timing checklists"
                ctaTo="/services"
              />
              <ServiceCard
                icon={<Stethoscope className="w-6 h-6" />}
                title="Doctor Consultations"
                description="Seamless coordination with geriatricians, cardiologists, and primary physicians for regular reviews and urgent questions."
                highlight="Direct clinic & specialist access"
                ctaTo="/services"
              />
              <ServiceCard
                icon={<Activity className="w-6 h-6" />}
                title="Health Monitoring"
                description="Consistent tracking of blood pressure, blood sugar, heart rate, and wellness observations shared across the care circle."
                highlight="Easy-to-read wellness summaries"
                ctaTo="/services"
              />
              <ServiceCard
                icon={<HomeIcon className="w-6 h-6" />}
                title="Scheduled Home Visits"
                description="Reliable caregiver and nurse check-ins tailored to weekly rhythms, recovery needs, and respite care schedules."
                highlight="Verified arrival & visit logs"
                ctaTo="/services"
              />
              <ServiceCard
                icon={<Users className="w-6 h-6" />}
                title="Family Care Coordination"
                tag="Family Sync"
                description="Sons, daughters, and relatives create their own accounts to link with elderly loved ones and stay effortlessly informed."
                highlight="Shared care visibility anywhere"
                ctaTo="/register"
              />
            </div>
          </div>
        </section>

        {/* How CareConnect Works */}
        <section className="py-20 bg-white border-y border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              eyebrow="How CareConnect Works"
              title="Simple Onboarding for Seniors, Families & Caregivers"
              subtitle="Designed so elderly members and their families can join independently, link profiles, and coordinate care within minutes."
            />

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#14532D] text-white font-extrabold text-sm">
                  01
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Create Separate Accounts
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Both an elderly person and their family members register with
                  their own dedicated roles on CareConnect.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#059669] text-white font-extrabold text-sm">
                  02
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Connect Family Profiles
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Family accounts link directly to the elderly member&apos;s
                  care profile to share schedules and updates securely.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#14532D] text-white font-extrabold text-sm">
                  03
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Match a Caregiver
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  We pair each senior with a vetted caregiver specializing in
                  their mobility, wellness, and companionship needs.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#059669] text-white font-extrabold text-sm">
                  04
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Stay Informed Together
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  View daily care schedules, medication checklists, assigned
                  caregivers, and doctor appointments in one place.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Caregivers */}
        <section className="py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionTitle
                centered={false}
                eyebrow="Trusted Professionals"
                title="Meet Our Featured Caregivers"
                subtitle="Experienced, compassionate specialists carefully vetted for senior home assistance."
              />
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-sm font-bold text-[#14532D] hover:bg-emerald-50 shrink-0"
              >
                Find Your Caregiver
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <CaregiverCard
                image="/images/avatar-1.svg"
                name="Maya Lin, RN"
                specialization="Geriatric & Memory Care Specialist"
                experience="9 Years Clinical & Home Care"
                rating="4.95"
                availability="Mon–Fri • Morning & Afternoon"
                location="Brookline & Greater Boston"
                ctaLabel="Connect Now"
                ctaTo="/register"
              />
              <CaregiverCard
                image="/images/avatar-5.svg"
                name="David Okafor, CNA"
                specialization="Mobility & Post-Surgery Support"
                experience="7 Years Rehabilitation Care"
                rating="4.92"
                availability="Tue–Sat • Full Day Coverage"
                location="Cambridge & Somerville"
                ctaLabel="Connect Now"
                ctaTo="/register"
              />
              <CaregiverCard
                image="/images/avatar-4.svg"
                name="Elena Morales, LPN"
                specialization="Chronic Wellness & Medication Care"
                experience="11 Years Senior Assistance"
                rating="4.98"
                availability="Mon–Sat • Flexible Visits"
                location="Newton & Wellesley"
                ctaLabel="Connect Now"
                ctaTo="/register"
              />
            </div>
          </div>
        </section>

        {/* Emergency Doctor Availability Section */}
        <section className="py-20 bg-gradient-to-br from-emerald-50 via-white to-emerald-50/60 border-y border-emerald-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-emerald-200 text-xs font-bold uppercase tracking-wider text-[#14532D]">
                  <PhoneCall className="w-3.5 h-3.5 text-[#059669]" />
                  On-Call Medical Directory
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Dedicated Emergency Doctors Available On Call
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Seniors and family members can immediately view verified
                  on-call physicians, hospital affiliations, consultation hours,
                  and direct clinic contact numbers.
                </p>
              </div>
              <Link
                to="/elderly/emergency-doctors"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#14532D] text-white font-bold text-sm hover:bg-[#059669] transition-colors shrink-0"
              >
                View All Emergency Doctors
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <EmergencyDoctorCard
                image="/images/avatar-3.svg"
                name="Dr. Robert Vance, MD"
                specialization="Geriatric Medicine"
                hospital="Meadowbrook Senior Medical Center"
                phone="+1 (617) 555-0142"
                availability="Available Now"
                consultationInfo="Direct phone & video triage • 24/7 Urgent Senior Line"
              />
              <EmergencyDoctorCard
                image="/images/avatar-6.svg"
                name="Dr. Priya Nair, MD"
                specialization="Cardiology & Hypertension"
                hospital="Beacon Heart & Vascular Institute"
                phone="+1 (617) 555-0188"
                availability="On Call Today"
                consultationInfo="Same-day cardiac guidance • 07:00 AM – 11:00 PM"
              />
              <EmergencyDoctorCard
                image="/images/avatar-2.svg"
                name="Dr. Samuel Brooks, MD"
                specialization="Internal & Acute Care"
                hospital="Harborview General Hospital"
                phone="+1 (617) 555-0165"
                availability="Available Now"
                consultationInfo="Rapid clinical consultation & prescription review"
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              eyebrow="Family Stories"
              title="Peace of Mind for Families, Comfort for Seniors"
              subtitle="Hear how CareConnect keeps multi-generational households connected every single day."
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <TestimonialCard
                avatar="/images/avatar-4.svg"
                quote="Living two states away from my father used to keep me anxious. Having my own CareConnect family account lets me see his morning medications and Maya's visit notes effortlessly."
                author="Sarah Jenkins"
                role="Daughter & Connected Family Member"
              />
              <TestimonialCard
                avatar="/images/avatar-2.svg"
                quote="The buttons are clear, the text is easy on my eyes, and I always know when my caregiver David is arriving or when my next clinic appointment is scheduled."
                author="Arthur Jenkins, 78"
                role="CareConnect Elderly Member"
              />
              <TestimonialCard
                avatar="/images/avatar-1.svg"
                quote="As a registered nurse, having every senior's daily care checklist, family contact, and doctor directory in one clean dashboard lets me focus fully on compassionate care."
                author="Maya Lin, RN"
                role="Certified CareConnect Caregiver"
              />
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 bg-[#F8FAFC]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-200 mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  Join CareConnect Today
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Ready to connect your loved ones with trusted daily care?
                </h2>
                <p className="mt-3 text-emerald-100 text-sm sm:text-base">
                  Register as an Elderly Member, Family Member, or Certified
                  Caregiver in just a few steps.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to="/register"
                  className="px-6 py-3.5 rounded-xl bg-white text-[#14532D] font-bold text-sm hover:bg-emerald-50 shadow-md transition-all"
                >
                  Create Account
                </Link>
                <Link
                  to="/login"
                  className="px-6 py-3.5 rounded-xl bg-white/15 border border-white/25 text-white font-bold text-sm hover:bg-white/25 transition-all"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
