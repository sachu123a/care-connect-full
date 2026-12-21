export default function StatCard({
  title,
  value,
  subtitle,
  badge,
  badgeClass = "bg-emerald-50 text-[#059669] border-emerald-200/70",
  iconWrapClass = "bg-emerald-50 text-[#059669]",
  icon,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all">
      <div className="flex items-start justify-between gap-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconWrapClass}`}
        >
          {icon}
        </div>
        {badge && (
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-bold border ${badgeClass}`}
          >
            {badge}
          </span>
        )}
      </div>
      <div className="mt-5">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
          {value}
        </p>
        {subtitle && (
          <p className="text-xs font-medium text-slate-500 mt-2">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
