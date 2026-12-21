
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ChevronDown,
  Building2,
} from "lucide-react";

import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import PageHeader from "../../Components/PageHeader";
import { createContactMessageAPI } from "../../Services/AllApi";


export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    inquiryType: "Family Member",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setSuccessMessage("");
    setErrorMessage("");
  };

  // Submit contact form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const result = await createContactMessageAPI(formData);

      if (result.status === 201 || result.status === 200) {
        setSuccessMessage(
          result.data.message || "Your message has been sent successfully!"
        );

        setFormData({
          fullName: "",
          email: "",
          phone: "",
          inquiryType: "Family Member",
          subject: "",
          message: "",
        });
      } else {
        setErrorMessage(
          result.data?.message || "Unable to send your message."
        );
      }
    } catch (error) {
      console.error("Contact form error:", error);

      setErrorMessage(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        <PageHeader
          badge="Contact & Support"
          title="We Are Here to Help Your Family Every Step of the Way"
          description="Questions about registering an elderly loved one, connecting a family account, or onboarding as a caregiver? Reach our care coordination team."
        />

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

              {/* Contact Information */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200/80 p-7 shadow-sm space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                      Direct Channels
                    </span>

                    <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                      CareConnect Support Desk
                    </h2>

                    <p className="text-sm text-slate-600 mt-2">
                      Our friendly coordinators assist seniors, families, and
                      caregivers seven days a week.
                    </p>
                  </div>

                  <div className="space-y-4">

                    <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
                      <Phone className="w-5 h-5 text-[#14532D] mt-0.5 shrink-0" />

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                          Care Support Line
                        </p>

                        <p className="text-base font-bold text-slate-900 mt-0.5">
                          +1 (800) 555-0194
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                      <Mail className="w-5 h-5 text-[#059669] mt-0.5 shrink-0" />

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Email Support
                        </p>

                        <p className="text-base font-bold text-slate-900 mt-0.5">
                          support@careconnect.health
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                      <Clock className="w-5 h-5 text-[#059669] mt-0.5 shrink-0" />

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Office Hours
                        </p>

                        <p className="text-sm font-semibold text-slate-800 mt-0.5">
                          Mon – Sun: 7:00 AM – 9:00 PM EST
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                      <MapPin className="w-5 h-5 text-[#059669] mt-0.5 shrink-0" />

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Headquarters
                        </p>

                        <p className="text-sm font-semibold text-slate-800 mt-0.5">
                          420 Meadowbrook Wellness Ave, Suite 300, Boston, MA
                          02116
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Location Visual Card */}
                <div className="rounded-2xl bg-gradient-to-br from-[#14532D] to-[#059669] text-white p-7 shadow-md">

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-emerald-200" />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold">
                        Boston Care Coordination Hub
                      </h3>

                      <p className="text-xs text-emerald-100">
                        Serving Greater New England &amp; Remote Families
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-white/10 border border-white/20 p-5 text-sm text-emerald-50 space-y-2">
                    <p className="font-semibold">
                      Visitor &amp; Caregiver Onboarding Center
                    </p>

                    <p className="text-xs text-emerald-100/90">
                      Accessible ground-floor entrance, family consultation
                      lounges, and dedicated senior orientation rooms.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7">

                <div className="bg-white rounded-2xl border border-slate-200/80 p-7 sm:p-10 shadow-sm">

                  <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                    Send a Message
                  </span>

                  <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                    Request Care Information
                  </h2>

                  <p className="text-sm text-slate-600 mt-1.5">
                    Fill out the details below and our coordination team will
                    follow up with tailored care guidance.
                  </p>

                  {/* Success Message */}
                  {successMessage && (
                    <div className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold">
                      {successMessage}
                    </div>
                  )}

                  {/* Error Message */}
                  {errorMessage && (
                    <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
                      {errorMessage}
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmit}
                    className="mt-7 space-y-5"
                  >

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Full Name
                        </label>

                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g., Sarah Jenkins"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#059669] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Email Address
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="sarah@example.com"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#059669] focus:bg-white"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (617) 555-0130"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#059669] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          I am inquiring as a
                        </label>

                        <select
                          name="inquiryType"
                          value={formData.inquiryType}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                        >
                          <option>Family Member</option>
                          <option>Elderly Person</option>
                          <option>Caregiver Applicant</option>
                          <option>Healthcare Partner</option>
                        </select>
                      </div>

                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Subject
                      </label>

                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Linking a family account or scheduling a home visit"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#059669] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Message
                      </label>

                      <textarea
                        rows="5"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share how we can help your loved one..."
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#059669] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold text-sm shadow-md shadow-emerald-900/15 hover:opacity-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4" />

                      {loading ? "Sending..." : "Send Message"}
                    </button>

                  </form>
                </div>
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div className="mt-20 max-w-4xl mx-auto">

              <div className="text-center mb-10">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold uppercase tracking-wider text-[#059669]">
                  FAQ
                </span>

                <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-4">

                <details className="group bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
                  <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-bold text-slate-900">
                    <span>
                      Can both an elderly person and their family member have
                      separate accounts?
                    </span>

                    <ChevronDown className="w-5 h-5 text-[#059669] shrink-0" />
                  </summary>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    Yes. During registration, seniors select the Elderly Person
                    role and relatives select the Family Member role. Once
                    linked, family members can view schedules, assigned
                    caregivers, doctor appointments, and health summaries.
                  </p>
                </details>

                <details className="group bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
                  <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-bold text-slate-900">
                    <span>
                      How are CareConnect caregivers screened and verified?
                    </span>

                    <ChevronDown className="w-5 h-5 text-[#059669] shrink-0" />
                  </summary>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    Every caregiver completes multi-state background checks,
                    clinical license verification (RN, LPN, CNA), reference
                    reviews, and senior communication training before appearing
                    on the platform.
                  </p>
                </details>

                <details className="group bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
                  <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-bold text-slate-900">
                    <span>
                      How do seniors find on-call doctors when medical advice is
                      needed?
                    </span>

                    <ChevronDown className="w-5 h-5 text-[#059669] shrink-0" />
                  </summary>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    Inside the Elderly &amp; Family portal, the dedicated
                    Emergency Doctors page lists available physicians,
                    specializations, hospital affiliations, consultation hours,
                    and direct phone numbers for immediate calling.
                  </p>
                </details>

              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
