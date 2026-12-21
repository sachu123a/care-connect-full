import { Link, NavLink } from "react-router-dom";
import {
  HeartPulse,
  Menu,
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Users,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#14532D] to-[#059669] flex items-center justify-center shadow-md shadow-emerald-900/15 group-hover:scale-105 transition-transform">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-[#14532D] block leading-none">
                CareConnect
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#059669] mt-1 block">
                Elderly Care Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            <NavLink
              to="/"
              end
              className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-[#14532D] hover:bg-emerald-50/70 transition-colors aria-[current=page]:bg-emerald-50 aria-[current=page]:text-[#14532D] aria-[current=page]:font-semibold"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-[#14532D] hover:bg-emerald-50/70 transition-colors aria-[current=page]:bg-emerald-50 aria-[current=page]:text-[#14532D] aria-[current=page]:font-semibold"
            >
              About
            </NavLink>
            <NavLink
              to="/services"
              className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-[#14532D] hover:bg-emerald-50/70 transition-colors aria-[current=page]:bg-emerald-50 aria-[current=page]:text-[#14532D] aria-[current=page]:font-semibold"
            >
              Services
            </NavLink>
            <NavLink
              to="/contact"
              className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-[#14532D] hover:bg-emerald-50/70 transition-colors aria-[current=page]:bg-emerald-50 aria-[current=page]:text-[#14532D] aria-[current=page]:font-semibold"
            >
              Contact
            </NavLink>

            <div className="h-5 w-px bg-slate-200 mx-2" />

            {/* Portal Shortcuts for All 4 Roles */}
            <Link
              to="/elderly/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#14532D] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/70 transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5 text-[#059669]" />
              Elderly
            </Link>
            <Link
              to="/family/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#14532D] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/70 transition-colors"
            >
              <Users className="w-3.5 h-3.5 text-[#059669]" />
              Family
            </Link>
            <Link
              to="/caregiver/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 transition-colors"
            >
              <Stethoscope className="w-3.5 h-3.5 text-[#059669]" />
              Caregiver
            </Link>
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#14532D]" />
              Admin
            </Link>
          </nav>

          {/* Desktop Auth CTAs */}
          <div className="hidden xl:flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#14532D] hover:bg-emerald-50 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#14532D] to-[#059669] hover:opacity-95 shadow-md shadow-emerald-900/15 transition-all"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile & Tablet Menu (Pure HTML details/summary without JS) */}
          <details className="xl:hidden relative">
            <summary className="list-none cursor-pointer p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50">
              <Menu className="w-5 h-5" />
            </summary>
            <div className="absolute right-0 mt-3 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 space-y-2 z-50">
              <Link
                to="/"
                className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#14532D]"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#14532D]"
              >
                About
              </Link>
              <Link
                to="/services"
                className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#14532D]"
              >
                Services
              </Link>
              <Link
                to="/contact"
                className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#14532D]"
              >
                Contact
              </Link>
              <div className="border-t border-slate-100 my-2 pt-2 space-y-1.5">
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Portals
                </p>
                <Link
                  to="/elderly/dashboard"
                  className="block px-3.5 py-2 rounded-xl text-sm font-semibold text-[#14532D] bg-emerald-50"
                >
                  Elderly Portal
                </Link>
                <Link
                  to="/family/dashboard"
                  className="block px-3.5 py-2 rounded-xl text-sm font-semibold text-[#14532D] bg-emerald-50/70"
                >
                  Family Member Portal
                </Link>
                <Link
                  to="/caregiver/dashboard"
                  className="block px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Caregiver Portal
                </Link>
                <Link
                  to="/admin/dashboard"
                  className="block px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Admin Portal
                </Link>
              </div>
              <div className="border-t border-slate-100 pt-3 flex gap-2">
                <Link
                  to="/login"
                  className="flex-1 text-center px-3 py-2.5 rounded-xl text-sm font-semibold text-[#14532D] border border-emerald-200 hover:bg-emerald-50"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="flex-1 text-center px-3 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#14532D]"
                >
                  Register
                </Link>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
