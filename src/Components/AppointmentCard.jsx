import { Calendar, Clock, MapPin, User } from "lucide-react";

export default function AppointmentCard({
  title,
  provider,
  patient,
  date,
  time,
  location,
  type,
  status = "Upcoming",
  statusClass = "bg-emerald-50 text-[#059669] border-emerald-200",
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {type && (
            <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">
              {type}
            </span>
          )}
          <h3 className="text-lg font-bold text-slate-900 mt-0.5">{title}</h3>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold border ${statusClass}`}
        >
          {status}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-[#059669] shrink-0" />
          <span>{provider}</span>
        </div>
        {patient && (
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#14532D] shrink-0" />
            <span>Member: {patient}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#059669] shrink-0" />
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#059669] shrink-0" />
          <span>{time}</span>
        </div>
      </div>

      {location && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-medium text-slate-500">
          <MapPin className="w-4 h-4 text-[#059669] shrink-0" />
          <span>{location}</span>
        </div>
      )}
    </div>
  );
}
