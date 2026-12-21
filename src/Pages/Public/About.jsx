import {
  HeartHandshake,
  ShieldCheck,
  Eye,
  Compass,
  CheckCircle2,
  Users,
  Award,
  Sparkles,
} from "lucide-react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import PageHeader from "../../Components/PageHeader";
import SectionTitle from "../../Components/SectionTitle";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        <PageHeader
          badge="About CareConnect"
          title="Reimagining Elderly Care Through Human Connection"
          description="We believe aging at home should feel dignified, joyful, and deeply connected—supported by trusted caregivers, attentive doctors, and empowered families."
          actionLabel="Join Our Community"
          actionTo="/register"
        />

        {/* Company Introduction */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold uppercase tracking-wider text-[#059669]">
                  Our Story
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Built for Seniors, Trusted by Families Everywhere
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  CareConnect started with a simple observation: families want
                  to stay deeply involved in their aging parents&apos;
                  well-being, yet care information is often scattered across
                  paper notes, phone calls, and disconnected clinics.
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  Today, CareConnect provides one calm digital home where
                  seniors enjoy readable schedules and direct doctor contacts,
                  caregivers deliver consistent daily assistance, and family
                  members stay connected from across town or across the country.
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-3xl bg-emerald-50/60 border border-emerald-100 p-4 shadow-sm">
                  <img
                    src="/images/about-mission.svg"
                    alt="CareConnect Tri-Party Care Model: Family, Caregivers, and Doctors"
                    className="w-full h-auto rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-2xl bg-gradient-to-br from-[#14532D] to-[#166534] text-white p-8 sm:p-10 shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6 text-emerald-200" />
                </div>
                <h3 className="text-2xl font-extrabold">Our Mission</h3>
                <p className="mt-3 text-emerald-50/90 leading-relaxed">
                  To empower elderly individuals to live comfortably and
                  independently while giving their families complete clarity,
                  reliable caregiver support, and accessible medical guidance.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/90 p-8 sm:p-10 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-6">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Our Vision
                </h3>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  A world where every senior experiences compassionate,
                  coordinated care at home—and no family caregiver ever feels
                  isolated or uncertain about a loved one&apos;s daily routine.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-white border-y border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              eyebrow="Core Values"
              title="The Principles Guiding Every Care Interaction"
              subtitle="Every feature and caregiver partnership at CareConnect is anchored in dignity, clarity, and trust."
            />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-4">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  Compassion First
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Warmth, patience, and human respect sit at the heart of every
                  home visit and consultation.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  Clinical Trust
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Rigorous background screening, license verification, and
                  ongoing geriatric training for all caregivers.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  Family Inclusion
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Dedicated family accounts ensure loved ones remain connected
                  to schedules, caregivers, and doctors.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  Senior-Friendly Clarity
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Large typography, calm colors, and intuitive navigation built
                  specifically for effortless senior reading.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose CareConnect */}
        <section className="py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-12 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold uppercase tracking-wider text-[#059669]">
                    Why Choose Us
                  </span>
                  <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
                    A Complete Care Ecosystem Built for Peace of Mind
                  </h2>
                  <p className="mt-3 text-slate-600 leading-relaxed">
                    Unlike fragmented staffing agencies, CareConnect unites
                    everyday home assistance, medical directories, and family
                    transparency under one roof.
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        Dual Senior &amp; Family Accounts
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Both seniors and relatives join and link profiles.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        Verified Caregiver Roster
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Credentialed RNs, LPNs, and certified aides.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        Direct Doctor Directory
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Fast access to on-call physicians and clinics.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        Accessible High-Contrast UI
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Designed with larger readable fonts for seniors.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              eyebrow="Leadership & Clinical Board"
              title="The Team Behind CareConnect"
              subtitle="Healthcare clinicians, geriatric specialists, and human-centered designers dedicated to elder well-being."
            />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6 text-center hover:shadow-md transition-all">
                <img
                  src="/images/avatar-1.svg"
                  alt="Dr. Claire Bennett"
                  className="w-20 h-20 rounded-2xl mx-auto border-2 border-emerald-100"
                />
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Dr. Claire Bennett
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#059669] mt-1">
                  Chief Medical Officer
                </p>
                <p className="mt-2.5 text-sm text-slate-600">
                  18 years leading geriatric home health and transitional care.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6 text-center hover:shadow-md transition-all">
                <img
                  src="/images/avatar-3.svg"
                  alt="Marcus Sterling"
                  className="w-20 h-20 rounded-2xl mx-auto border-2 border-emerald-100"
                />
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Marcus Sterling
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#059669] mt-1">
                  Co-Founder &amp; CEO
                </p>
                <p className="mt-2.5 text-sm text-slate-600">
                  Dedicated to building accessible family care technology.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6 text-center hover:shadow-md transition-all">
                <img
                  src="/images/avatar-4.svg"
                  alt="Hannah Alvarez"
                  className="w-20 h-20 rounded-2xl mx-auto border-2 border-emerald-100"
                />
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Hannah Alvarez, RN
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#059669] mt-1">
                  Director of Caregivers
                </p>
                <p className="mt-2.5 text-sm text-slate-600">
                  Oversees caregiver onboarding, training, and quality audits.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6 text-center hover:shadow-md transition-all">
                <img
                  src="/images/avatar-5.svg"
                  alt="Daniel Park"
                  className="w-20 h-20 rounded-2xl mx-auto border-2 border-emerald-100"
                />
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Daniel Park
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#059669] mt-1">
                  Head of Accessibility UX
                </p>
                <p className="mt-2.5 text-sm text-slate-600">
                  Crafts intuitive, high-contrast interfaces for older adults.
                </p>
              </div>
            </div>

            <div className="mt-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#14532D]">
                <Award className="w-4 h-4 text-[#059669]" />
                Accredited Age-Friendly Digital Health Partner 2026
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
