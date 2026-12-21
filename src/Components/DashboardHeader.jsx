import { Bell, Search } from "lucide-react";

export default function DashboardHeader({
  title = "Dashboard",
  subtitle = "Overview of your care network",
  userName = "Dr. Claire Bennett",
  userRole = "Platform Administrator",
  avatar = "/images/avatar-1.svg",
  large = false,
}) {
  return (
    <header className="bg-white border-b border-slate-200/80 px-4 sm:px-8 py-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1
            className={
              large
                ? "text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
                : "text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
            }
          >
            {title}
          </h1>
          <p
            className={
              large
                ? "text-base text-slate-600 mt-1"
                : "text-sm text-slate-500 mt-0.5"
            }
          >
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {/* Static Search Bar UI */}
          <div className="hidden sm:flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 w-60 focus-within:border-[#059669] focus-within:bg-white transition-colors">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="Search schedules, profiles..."
              readOnly
              className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none w-full"
            />
          </div>

          {/* Notification Indicator */}
          <div className="relative w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-[#14532D]">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#059669]" />
          </div>

          {/* User Profile Pill */}
          <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
            <img
              src={avatar}
              alt={userName}
              className="w-10 h-10 rounded-xl object-cover border border-emerald-200 bg-emerald-50"
            />
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-tight">
                {userName}
              </p>
              <p className="text-xs font-medium text-[#059669]">{userRole}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
