import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function ServiceCard({
  icon,
  title,
  description,
  highlight,
  tag,
  ctaTo = "/services",
  ctaLabel = "Explore Service",
}) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 p-7 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="w-13 h-13 p-3.5 rounded-2xl bg-emerald-50 text-[#059669] group-hover:bg-[#14532D] group-hover:text-white transition-colors">
            {icon}
          </div>
          {tag && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#14532D] border border-emerald-200/70">
              {tag}
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#14532D] transition-colors">
          {title}
        </h3>
        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
          {description}
        </p>

        {highlight && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#059669]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{highlight}</span>
          </div>
        )}
      </div>

      <div className="mt-6">
        <Link
          to={ctaTo}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14532D] hover:text-[#059669] transition-colors"
        >
          {ctaLabel}
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
