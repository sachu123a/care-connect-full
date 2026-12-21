import { Star, Quote } from "lucide-react";

export default function TestimonialCard({
  quote,
  author,
  role,
  avatar = "/images/avatar-2.svg",
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1 text-amber-400">
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
          </div>
          <Quote className="w-6 h-6 text-emerald-200" />
        </div>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3.5">
        <img
          src={avatar}
          alt={author}
          className="w-12 h-12 rounded-full object-cover border border-emerald-200 bg-emerald-50"
        />
        <div>
          <p className="text-sm font-bold text-slate-900">{author}</p>
          <p className="text-xs font-medium text-[#059669]">{role}</p>
        </div>
      </div>
    </div>
  );
}
