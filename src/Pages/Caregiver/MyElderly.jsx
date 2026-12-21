
import { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  HeartPulse,
  MapPin,
  Users,
  UserRound,
  LoaderCircle,
  UsersRound,
  CheckCircle2,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import { getCaregiverRequestsAPI } from "../../Services/AllApi";

export default function CaregiverMyElderly() {
  const [elderlyMembers, setElderlyMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchMyElderly = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const result = await getCaregiverRequestsAPI();

      if (result.status === 200) {
        const requests =
          result.data.requests ||
          result.data.careRequests ||
          [];

        // Show only accepted care requests
        const acceptedRequests = requests.filter(
          (request) => request.status === "accepted"
        );

        setElderlyMembers(acceptedRequests);
      }
    } catch (error) {
      console.log(error);
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to load elderly members."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyElderly();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="caregiver" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="My Elderly Members"
          subtitle="View the elderly members whose care requests you have accepted"
          userName="Caregiver"
          userRole="Approved Caregiver"
          avatar="/images/avatar-1.svg"
        />

        <main className="p-4 sm:p-8 space-y-7">

          {/* Page heading */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                My Assigned Elderly Members
              </h2>
              <p className="text-slate-500 mt-1">
                Your accepted care connections and their profile information.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-3">
              <UsersRound className="w-6 h-6 text-emerald-600" />
              <div>
                <p className="text-2xl font-extrabold text-[#14532D]">
                  {elderlyMembers.length}
                </p>
                <p className="text-xs font-semibold text-emerald-700">
                  Connected Members
                </p>
              </div>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <LoaderCircle className="w-9 h-9 text-emerald-600 animate-spin mx-auto" />
              <p className="text-slate-500 font-medium mt-4">
                Loading your elderly members...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && errorMessage && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-red-700">
              {errorMessage}
              <button
                onClick={fetchMyElderly}
                className="block mt-3 font-bold underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* Empty state */}
          {!loading &&
            !errorMessage &&
            elderlyMembers.length === 0 && (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
                <Users className="w-14 h-14 text-slate-300 mx-auto" />

                <h3 className="text-xl font-bold text-slate-800 mt-4">
                  No elderly members yet
                </h3>

                <p className="text-slate-500 mt-2 max-w-md mx-auto">
                  When you accept a care request from an elderly member,
                  their profile will appear here.
                </p>
              </div>
            )}

          {/* Accepted elderly members */}
          {!loading && elderlyMembers.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {elderlyMembers.map((request) => {
                const elderly = request.elderlyId;

                if (!elderly) return null;

                return (
                  <div
                    key={request._id}
                    className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5 hover:shadow-md transition"
                  >
                    {/* Member information */}
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl border-2 border-emerald-100 bg-emerald-50 flex items-center justify-center">
                          <UserRound className="w-9 h-9 text-emerald-700" />
                        </div>

                        <div>
                          <h2 className="text-xl font-bold text-slate-900">
                            {elderly.fullName || "Elderly Member"}
                          </h2>

                          <p className="text-sm font-semibold text-[#059669] mt-1">
                            {elderly.age
                              ? `Age ${elderly.age}`
                              : "Age not provided"}
                            {elderly.gender
                              ? ` • ${elderly.gender}`
                              : ""}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-[#14532D] text-xs font-bold border border-emerald-200">
                        <CheckCircle2 className="w-4 h-4" />
                        Connected
                      </span>
                    </div>

                    {/* Contact information */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                          <Phone className="w-4 h-4 text-[#059669]" />
                          Phone
                        </p>

                        <p className="text-sm font-semibold text-slate-800 mt-2 break-all">
                          {elderly.phone || "Not provided"}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                          <Mail className="w-4 h-4 text-[#059669]" />
                          Email
                        </p>

                        <p className="text-sm font-semibold text-slate-800 mt-2 break-all">
                          {elderly.email || "Not provided"}
                        </p>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#059669]" />
                        Address
                      </p>

                      <p className="text-sm font-semibold text-slate-800 mt-2">
                        {elderly.address || "Address not provided"}
                      </p>
                    </div>

                    {/* Health information */}
                    <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14532D]">
                        <HeartPulse className="w-4 h-4 text-[#059669]" />
                        Health Information
                      </div>

                      <p className="text-sm text-slate-700">
                        <strong>Blood Group:</strong>{" "}
                        {elderly.bloodGroup || "Not provided"}
                      </p>

                      <p className="text-sm text-slate-700">
                        <strong>Medical Conditions:</strong>{" "}
                        {elderly.medicalConditions || "No information provided"}
                      </p>

                      <p className="text-sm text-slate-700">
                        <strong>Emergency Contact:</strong>{" "}
                        {elderly.emergencyContact || "Not provided"}
                      </p>
                    </div>

                    {/* Request details */}
                    <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#14532D]">
                        Care Request Message
                      </p>

                      <p className="text-sm text-slate-700 mt-2">
                        {request.message || "No message provided."}
                      </p>

                      <p className="text-xs text-emerald-700 font-semibold mt-3">
                        Request accepted
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
