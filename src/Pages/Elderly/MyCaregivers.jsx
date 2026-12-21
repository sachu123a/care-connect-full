import { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  Award,
  MapPin,
  ShieldCheck,
  UserRound,
  Users,
  Send,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

import {
  getApprovedCaregiversAPI,
  createCareRequestAPI,
} from "../../Services/AllApi";

export default function ElderlyMyCaregivers() {
  const [caregivers, setCaregivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [sendingId, setSendingId] = useState(null);
  const [requestedIds, setRequestedIds] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch approved caregivers
  const fetchCaregivers = async () => {
    try {
      setLoading(true);

      const result = await getApprovedCaregiversAPI();

      if (result.status === 200) {
        setCaregivers(result.data.caregivers || []);
      }
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to load caregivers. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaregivers();
  }, []);

  // Send care request
  const handleSendRequest = async (caregiverId) => {
    try {
      setSendingId(caregiverId);
      setSuccessMessage("");
      setErrorMessage("");

      const result = await createCareRequestAPI(
        caregiverId,
        message
      );

      if (result.status === 200 || result.status === 201) {
        setRequestedIds((previous) => [...previous, caregiverId]);
        setMessage("");
        setSuccessMessage("Care request sent successfully!");
      }
    } catch (error) {
      console.log(error);

      setErrorMessage(
        error.response?.data?.message ||
          "Unable to send care request. Please try again."
      );
    } finally {
      setSendingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="elderly" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          large={true}
          title="My Caregivers"
          subtitle="Find approved caregivers and send a request for care assistance"
          userName="Elderly Member"
          userRole="CareConnect Member"
          avatar="/images/avatar-2.svg"
        />

        <main className="p-4 sm:p-8 space-y-7 max-w-6xl w-full">

          {/* Page heading */}
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Available Caregivers
            </h2>
            <p className="text-slate-500 mt-2">
              Browse verified caregivers and request their assistance.
            </p>
          </div>

          {/* Success message */}
          {successMessage && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#14532D]">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <p className="font-semibold">{successMessage}</p>
            </div>
          )}

          {/* Error message */}
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700">
              {errorMessage}
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
              <LoaderCircle className="w-8 h-8 animate-spin text-emerald-600 mx-auto" />
              <p className="mt-4 text-slate-500 font-medium">
                Loading approved caregivers...
              </p>
            </div>
          ) : caregivers.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
              <Users className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-xl font-bold text-slate-800 mt-4">
                No caregivers available
              </h3>
              <p className="text-slate-500 mt-2">
                There are currently no approved caregivers. Please check again
                later.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {caregivers.map((caregiver) => {
                const alreadyRequested = requestedIds.includes(
                  caregiver._id
                );

                return (
                  <div
                    key={caregiver._id}
                    className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm hover:shadow-md transition"
                  >
                    {/* Caregiver heading */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                      <div className="w-20 h-20 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                        <UserRound className="w-10 h-10 text-emerald-700" />
                      </div>

                      <div className="flex-1">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#14532D] text-xs font-bold uppercase border border-emerald-200">
                          <ShieldCheck className="w-4 h-4" />
                          Approved Caregiver
                        </span>

                        <h3 className="text-xl font-extrabold text-slate-900 mt-2">
                          {caregiver.fullName}
                        </h3>

                        <p className="text-sm text-slate-500 mt-1">
                          CareConnect Registered Caregiver
                        </p>
                      </div>
                    </div>

                    {/* Caregiver information */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

                      <div className="p-4 rounded-2xl bg-slate-50">
                        <p className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                          <Phone className="w-4 h-4 text-emerald-600" />
                          Phone
                        </p>
                        <p className="font-semibold text-slate-800 mt-2 break-all">
                          {caregiver.phone || "Not provided"}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-slate-50">
                        <p className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                          <Mail className="w-4 h-4 text-emerald-600" />
                          Email
                        </p>
                        <p className="font-semibold text-slate-800 mt-2 text-sm break-all">
                          {caregiver.email || "Not provided"}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-slate-50">
                        <p className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                          <Award className="w-4 h-4 text-emerald-600" />
                          Qualification
                        </p>
                        <p className="font-semibold text-slate-800 mt-2">
                          {caregiver.qualification || "Not provided"}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-slate-50">
                        <p className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          Experience
                        </p>
                        <p className="font-semibold text-slate-800 mt-2">
                          {caregiver.experience || 0} Years
                        </p>
                      </div>

                    </div>

                    {/* Address */}
                    <div className="mt-4 p-4 rounded-2xl bg-slate-50">
                      <p className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-emerald-600" />
                        Address
                      </p>
                      <p className="font-semibold text-slate-800 mt-2">
                        {caregiver.address || "Not provided"}
                      </p>
                    </div>

                    {/* Request section */}
                    <div className="mt-6 border-t border-slate-100 pt-5">
                      {alreadyRequested ? (
                        <div className="flex items-center justify-center gap-2 p-4 rounded-xl bg-emerald-50 text-[#14532D] font-bold">
                          <CheckCircle2 className="w-5 h-5" />
                          Request Sent
                        </div>
                      ) : (
                        <>
                          <label className="block text-sm font-bold text-slate-700 mb-2">
                            Message to caregiver
                          </label>

                          <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            rows="3"
                            placeholder="Explain what kind of care assistance you need..."
                            className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none text-sm"
                          />

                          <button
                            onClick={() => handleSendRequest(caregiver._id)}
                            disabled={sendingId !== null}
                            className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold shadow-md hover:opacity-95 disabled:opacity-60 transition"
                          >
                            {sendingId === caregiver._id ? (
                              <>
                                <LoaderCircle className="w-5 h-5 animate-spin" />
                                Sending...
                              </>
                            ) : (
                              <>
                                <Send className="w-5 h-5" />
                                Send Care Request
                              </>
                            )}
                          </button>
                        </>
                      )}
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