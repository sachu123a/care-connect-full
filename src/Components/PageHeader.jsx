import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function PageHeader({
  badge,
  title,
  description,
  actionLabel,
  actionTo,
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#14532D] via-[#166534] to-[#059669] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10">
        <div className="max-w-3xl">
          {badge && (
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-semibold uppercase tracking-wider text-emerald-100 mb-5">
              {badge}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-emerald-50/90 leading-relaxed">
            {description}
          </p>
          {actionLabel && actionTo && (
            <div className="mt-8">
              <Link
                to={actionTo}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#14532D] font-bold text-sm hover:bg-emerald-50 shadow-lg transition-all"
              >
                {actionLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
