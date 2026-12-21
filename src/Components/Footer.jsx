import { Link } from "react-router-dom";
import { HeartPulse, Mail, Phone, MapPin, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#14532D] text-white border-t border-emerald-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                <HeartPulse className="w-6 h-6 text-emerald-300" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white block leading-none">
                  CareConnect
                </span>
                <span className="text-xs font-medium text-emerald-200 mt-1 block">
                  Compassionate Care, Connected
                </span>
              </div>
            </Link>
            <p className="text-sm text-emerald-100/85 leading-relaxed">
              A unified elderly care coordination platform uniting seniors,
              independent family accounts, certified caregivers, and trusted
              medical professionals.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-emerald-100">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              Verified Caregiver Network
            </div>
          </div>

          {/* Public Pages */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-200 mb-4">
              Platform
            </h3>
            <ul className="space-y-3 text-sm text-emerald-100/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-white transition-colors"
                >
                  Care Services
                </Link>
              </li>
              <li>
                <Link
                  to="/elderly/subscription-plans"
                  className="hover:text-white transition-colors"
                >
                  Subscription Plans
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact &amp; FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/caregiver/join-request"
                  className="hover:text-white transition-colors"
                >
                  Apply as a Caregiver
                </Link>
              </li>
            </ul>
          </div>

          {/* Dashboards */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-200 mb-4">
              Care Portals
            </h3>
            <ul className="space-y-3 text-sm text-emerald-100/85">
              <li>
                <Link
                  to="/elderly/dashboard"
                  className="hover:text-white transition-colors"
                >
                  Elderly Care Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/family/dashboard"
                  className="hover:text-white transition-colors"
                >
                  Family Member Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/elderly/emergency-doctors"
                  className="hover:text-white transition-colors"
                >
                  On-Call Emergency Doctors
                </Link>
              </li>
              <li>
                <Link
                  to="/caregiver/dashboard"
                  className="hover:text-white transition-colors"
                >
                  Caregiver Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/dashboard"
                  className="hover:text-white transition-colors"
                >
                  Administration Console
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/caregiver-requests"
                  className="hover:text-white transition-colors"
                >
                  Caregiver Applications
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-200 mb-4">
              Reach Our Team
            </h3>
            <ul className="space-y-3.5 text-sm text-emerald-100/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                <span>420 Meadowbrook Wellness Ave, Suite 300, Boston, MA</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>+1 (800) 555-0194</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>support@careconnect.health</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/80">
          <p>&copy; 2026 CareConnect Health Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">
              Care Standards
            </Link>
            <Link to="/services" className="hover:text-white transition-colors">
              Privacy &amp; Dignity
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Support Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
