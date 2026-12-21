import { Phone, Building2, Clock, Stethoscope, CheckCircle2 } from "lucide-react";

export default function EmergencyDoctorCard({
  image = "/images/avatar-3.svg",
  name,
  specialization,
  hospital,
  phone,
  availability = "Available Now",
  availabilityClass = "bg-emerald-50 text-[#059669] border-emerald-200",
  consultationInfo,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-4">
            <img
              src={image}
              alt={name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-100 bg-emerald-50"
            />
            <div>
              <h3 className="text-xl font-bold text-slate-900">{name}</h3>
              <p className="text-base font-semibold text-[#059669] flex items-center gap-1.5 mt-0.5">
                <Stethoscope className="w-4 h-4 shrink-0" />
                {specialization}
              </p>
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${availabilityClass}`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {availability}
          </span>
        </div>

        <div className="mt-5 space-y-3 text-base text-slate-700 bg-slate-50/80 rounded-xl p-4 border border-slate-100">
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 text-[#14532D] shrink-0" />
            <span className="font-medium">{hospital}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-[#059669] shrink-0" />
            <span className="font-bold text-slate-900">{phone}</span>
          </div>
          {consultationInfo && (
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
              <span className="text-sm text-slate-600">{consultationInfo}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6">
        <a
          href={`tel:${phone}`}
          className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold text-base shadow-md shadow-emerald-900/15 hover:opacity-95 transition-all"
        >
          <Phone className="w-5 h-5" />
          Call Doctor
        </a>
      </div>
    </div>
  );
}
