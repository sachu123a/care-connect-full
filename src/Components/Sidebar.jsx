
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  HeartPulse,
  LayoutDashboard,
  Users,
  UserCheck,
  HeartHandshake,
  CalendarClock,
  CreditCard,
  BarChart3,
  Settings,
  ClipboardList,
  UserCircle,
  Stethoscope,
  Home,
  LogOut,
  Menu,
  FileCheck2,
  UserPlus,
  CalendarPlus,
  Sparkles,
  Link2,
} from "lucide-react";

import { getAdminDashboardStatsAPI } from "../Services/AllApi";

export default function Sidebar({ portal = "admin" }) {
  const [adminStats, setAdminStats] = useState(null);

  useEffect(() => {
    if (portal !== "admin") return;

    const fetchAdminStats = async () => {
      try {
        const response = await getAdminDashboardStatsAPI();
        setAdminStats(response.data.stats);
      } catch (error) {
        console.log("Unable to load sidebar statistics:", error);
      }
    };

    fetchAdminStats();
  }, [portal]);

  const mobileClass =
    "flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-emerald-50 aria-[current=page]:bg-emerald-50 aria-[current=page]:text-[#14532D] aria-[current=page]:font-semibold";

  const desktopClass =
    "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-emerald-50/70 hover:text-[#14532D] transition-colors aria-[current=page]:bg-emerald-50 aria-[current=page]:text-[#14532D] aria-[current=page]:font-semibold aria-[current=page]:border aria-[current=page]:border-emerald-200/70";

  const elderlyClass =
    "flex items-center gap-3.5 px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-emerald-50 hover:text-[#14532D] transition-colors aria-[current=page]:bg-[#14532D] aria-[current=page]:text-white aria-[current=page]:font-bold aria-[current=page]:shadow-sm";

  const adminItems = [
    {
      to: "/admin/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      to: "/admin/caregiver-requests",
      label: "Caregiver Requests",
      icon: FileCheck2,
      count: adminStats?.pendingCaregivers,
      countColor: "bg-amber-100 text-amber-800",
    },
    {
      to: "/admin/users",
      label: "Users",
      icon: Users,
      count: adminStats?.totalUsers,
    },
    {
      to: "/admin/caregivers",
      label: "Caregivers",
      icon: HeartHandshake,
    },
    {
      to: "/admin/elderly",
      label: "Elderly Members",
      icon: UserCheck,
      count: adminStats?.totalElderly,
    },
    {
      to: "/admin/appointments",
      label: "Appointments",
      icon: CalendarClock,
    },
    {
      to: "/admin/payments",
      label: "Payments",
      icon: CreditCard,
    },
    {
      to: "/admin/reports",
      label: "Reports",
      icon: BarChart3,
    },
    {
      to: "/admin/settings",
      label: "Settings",
      icon: Settings,
    },
  ];

  const caregiverItems = [
    {
      to: "/caregiver/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      to: "/caregiver/my-elderly",
      label: "My Elderly",
      icon: UserCheck,
    },
    {
      to: "/caregiver/care-schedule",
      label: "Care Schedule",
      icon: ClipboardList,
    },
    {
      to: "/caregiver/appointments",
      label: "Appointments",
      icon: CalendarClock,
    },
    {
      to: "/caregiver/join-request",
      label: "Joining Request",
      icon: UserPlus,
    },
    {
      to: "/caregiver/profile",
      label: "My Profile",
      icon: UserCircle,
    },
  ];

  const elderlyItems = [
    {
      to: "/elderly/dashboard",
      label: "Home Overview",
      icon: LayoutDashboard,
    },
    {
      to: "/elderly/book-appointment",
      label: "Book Appointment",
      icon: CalendarPlus,
    },
    {
      to: "/elderly/care-schedule",
      label: "Daily Care Schedule",
      icon: ClipboardList,
    },
    {
      to: "/elderly/my-caregivers",
      label: "My Caregivers",
      icon: HeartHandshake,
    },
    {
      to: "/elderly/subscription-plans",
      label: "Subscription Plans",
      icon: Sparkles,
    },
    {
      to: "/elderly/emergency-doctors",
      label: "Emergency Doctors",
      icon: Stethoscope,
    },
    {
      to: "/elderly/family-members",
      label: "Family Members",
      icon: Users,
    },
    {
      to: "/elderly/profile",
      label: "My Profile",
      icon: UserCircle,
    },
  ];

  const familyItems = [
    {
      to: "/family/dashboard",
      label: "Family Dashboard",
      icon: LayoutDashboard,
    },
    {
      to: "/family/connected-elderly",
      label: "Connected Elderly",
      icon: Link2,
    },
    {
      to: "/family/appointments",
      label: "Appointments",
      icon: CalendarClock,
    },
    {
      to: "/family/care-schedule",
      label: "Care Schedule",
      icon: ClipboardList,
    },
    {
      to: "/family/caregivers",
      label: "Caregivers",
      icon: HeartHandshake,
    },
    {
      to: "/family/subscription-plans",
      label: "Subscription Plans",
      icon: Sparkles,
    },
    {
      to: "/family/profile",
      label: "My Profile",
      icon: UserCircle,
    },
  ];

  const portalItems =
    portal === "admin"
      ? adminItems
      : portal === "caregiver"
        ? caregiverItems
        : portal === "elderly"
          ? elderlyItems
          : familyItems;

  const portalTitle = {
    admin: "Admin Console",
    caregiver: "Caregiver Portal",
    elderly: "Elderly Care",
    family: "Family Portal",
  };

  const desktopTitle = {
    admin: "Admin Console",
    caregiver: "Caregiver Workspace",
    elderly: "Elderly Care Portal",
    family: "Family Care Circle",
  };

  const sectionTitle = {
    admin: "Administration",
    caregiver: "Caregiver Menu",
    elderly: "My Care Portal",
    family: "Family Care Circle",
  };

  const renderCount = (item) => {
    if (item.count === undefined || item.count === null) return null;

    return (
      <span
        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
          item.countColor || "bg-emerald-100 text-emerald-800"
        }`}
      >
        {item.count}
      </span>
    );
  };

  return (
    <>
      {/* Mobile Top Bar Navigation */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#14532D] to-[#059669] flex items-center justify-center">
            <HeartPulse className="w-5 h-5 text-white" />
          </div>

          <div>
            <span className="font-extrabold text-[#14532D] text-base leading-none block">
              CareConnect
            </span>
            <span className="text-[11px] font-semibold text-[#059669] uppercase tracking-wider">
              {portalTitle[portal]}
            </span>
          </div>
        </Link>

        <details className="relative">
          <summary className="list-none cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50">
            <Menu className="w-4 h-4" />
            Menu
          </summary>

          <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-3 space-y-1 z-50 max-h-[80vh] overflow-y-auto">
            {portalItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={mobileClass}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {portal === "admin" && renderCount(item)}
                </NavLink>
              );
            })}

            <div className="border-t border-slate-100 pt-2 mt-2 space-y-1">
              <Link
                to="/"
                className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <Home className="w-4 h-4" />
                Public Website
              </Link>

              <Link
                to="/login"
                className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Link>
            </div>
          </div>
        </details>
      </div>

      {/* Desktop Fixed-Width Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 shrink-0 bg-white border-r border-slate-200/90 min-h-screen sticky top-0">
        {/* Sidebar Brand */}
        <div className="p-6 border-b border-slate-100">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#14532D] to-[#059669] flex items-center justify-center shadow-md shadow-emerald-900/15">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>

            <div>
              <span className="text-lg font-extrabold text-[#14532D] block leading-none">
                CareConnect
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669] mt-1 block">
                {desktopTitle[portal]}
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-1.5">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            {sectionTitle[portal]}
          </p>

          {portalItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => {
                  const baseClass =
                    portal === "elderly" ? elderlyClass : desktopClass;

                  return `${baseClass} ${
                    item.count !== undefined && item.count !== null
                      ? "justify-between"
                      : ""
                  }`;
                }}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      portal === "elderly" ? "" : "text-[#059669]"
                    }`}
                  />
                  {item.label}
                </span>

                {portal === "admin" && renderCount(item)}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Portal Links & Sign Out */}
        <div className="p-4 border-t border-slate-100 space-y-2 bg-slate-50/70">
          <div className="rounded-xl bg-emerald-50/90 border border-emerald-200/70 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#14532D]">
              Switch Portal
            </p>

            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <Link
                to="/elderly/dashboard"
                className="px-2.5 py-1.5 rounded-lg bg-white text-xs font-semibold text-center text-[#14532D] border border-emerald-200 hover:bg-emerald-100"
              >
                Elderly
              </Link>

              <Link
                to="/family/dashboard"
                className="px-2.5 py-1.5 rounded-lg bg-white text-xs font-semibold text-center text-[#059669] border border-emerald-200 hover:bg-emerald-100"
              >
                Family
              </Link>

              <Link
                to="/caregiver/dashboard"
                className="px-2.5 py-1.5 rounded-lg bg-white text-xs font-semibold text-center text-slate-700 border border-slate-200 hover:bg-slate-100"
              >
                Caregiver
              </Link>

              <Link
                to="/admin/dashboard"
                className="px-2.5 py-1.5 rounded-lg bg-white text-xs font-semibold text-center text-slate-700 border border-slate-200 hover:bg-slate-100"
              >
                Admin
              </Link>
            </div>
          </div>

          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-white hover:text-[#14532D] transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Website
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Link>
        </div>
      </aside>
    </>
  );
}
