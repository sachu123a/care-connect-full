import { Link } from "react-router-dom";
import { Star, Award, Clock, MapPin, Phone } from "lucide-react";

export default function CaregiverCard({
  image = "/images/avatar-1.svg",
  name,
  specialization,
  experience,
  rating = "4.9",
  availability = "Available Today",
  location,
  phone,
  ctaLabel = "View Profile",
  ctaTo = "/register",
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={image}
              alt={name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-100 bg-emerald-50"
            />
            <div>
              <h3 className="text-lg font-bold text-slate-900">{name}</h3>
              <p className="text-sm font-semibold text-[#059669]">
                {specialization}
              </p>
              <div className="flex items-center gap-1.5 mt-1 text-xs font-semibold text-amber-600">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{rating} Rating</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2.5 text-sm text-slate-600">
          <div className="flex items-center gap-2.5">
            <Award className="w-4 h-4 text-[#059669] shrink-0" />
            <span>{experience}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#059669] shrink-0" />
            <span className="text-[#14532D] font-medium">{availability}</span>
          </div>
          {location && (
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#059669] shrink-0" />
              <span>{location}</span>
            </div>
          )}
          {phone && (
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#059669] shrink-0" />
              <span>{phone}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-emerald-50 text-[#14532D] text-xs font-bold border border-emerald-200/70">
          Verified Caregiver
        </span>
        <Link
          to={ctaTo}
          className="text-sm font-bold text-[#14532D] hover:text-[#059669] transition-colors"
        >
          {ctaLabel} &rarr;
        </Link>
      </div>
    </div>
  );
}
