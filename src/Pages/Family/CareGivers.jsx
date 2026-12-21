
import { useEffect, useState } from "react";
import {
  UserRound,
  Phone,
  Mail,
  MapPin,
  Award,
  Clock,
  HeartHandshake,
  Send,
  LoaderCircle,
  Users,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";

import {
  getApprovedCaregiversAPI,
  createCareRequestAPI,
  getMyFamilyConnectionsAPI,
} from "../../Services/AllApi";

export default function FamilyCaregivers() {
  const [caregivers, setCaregivers] = useState([]);
  const [connections, setConnections] = useState([]);
  const [selectedElderlyId, setSelectedElderlyId] = useState("");

  const [loading, setLoading] = useState(true);
  const [sendingId, setSendingId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch approved caregivers and connected elderly members
  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [caregiverResult, connectionResult] = await Promise.all([
        getApprovedCaregiversAPI(),
        getMyFamilyConnectionsAPI(),
      ]);

      if (caregiverResult.status === 200) {
        setCaregivers(caregiverResult.data.caregivers || []);
      }

      if (connectionResult.status === 200) {
        const connectedMembers = connectionResult.data.connections || [];

        setConnections(connectedMembers);

        // Automatically select the first connected elderly member
        const firstConnection = connectedMembers.find(
          (connection) => connection.elderlyId?._id
        );

        if (firstConnection) {
          setSelectedElderlyId(firstConnection.elderlyId._id);
        }
      }
    } catch (err) {
      console.log(err);

      setError(
        err.response?.data?.message ||
          "Unable to fetch caregivers. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Send caregiver request
  
const handleSendRequest = async (caregiverId) => {
  if (!selectedElderlyId) {
    setError("Please select an elderly member.");
    return;
  }

  const requestData = {
    caregiverId: caregiverId,
    elderlyId: selectedElderlyId,
    message: "Requesting caregiver support for my connected elderly family member.",
  };

  console.log("Sending Care Request:", requestData);

  try {
    setSendingId(caregiverId);
    setMessage("");
    setError("");

    const result = await createCareRequestAPI(requestData);

    console.log("API Response:", result.data);

    if (result.status === 200 || result.status === 201) {
      setMessage(result.data.message || "Care request sent successfully!");
    }
  } catch (err) {
    console.log("Backend Error:", err.response?.data);
    console.log("Status Code:", err.response?.status);

    setError(
      err.response?.data?.message || "Unable to send care request."
    );
  } finally {
    setSendingId("");
  }
};

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="family" />

      <div className="flex-1 min-w-0">
        <DashboardHeader />

        <main className="p-5 md:p-8 max-w-7xl mx-auto">

          {/* Page Heading */}
          <div className="mb-8">
            <p className="text-sm font-semibold text-[#059669] mb-2">
              FAMILY PORTAL
            </p>

            <h1 className="text-3xl font-extrabold text-[#14532D]">
              Find Caregivers
            </h1>

            <p className="text-slate-500 mt-2">
              Find approved caregivers and request care for your connected elderly members.
            </p>
          </div>

          {/* Available Caregivers Count */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-7 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                <Users className="w-6 h-6 text-[#059669]" />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Available Approved Caregivers
                </p>

                <h2 className="text-3xl font-extrabold text-[#14532D]">
                  {loading ? "..." : caregivers.length}
                </h2>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {message && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
              {message}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="flex justify-center py-16">
              <LoaderCircle className="w-9 h-9 animate-spin text-[#059669]" />
            </div>

          ) : connections.length === 0 ? (

            /* No Connected Elderly */
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />

              <h3 className="text-lg font-bold text-slate-700">
                No Connected Elderly Members
              </h3>

              <p className="text-slate-500 mt-2">
                Connect to an elderly member and get their approval before requesting caregiver services.
              </p>
            </div>

          ) : caregivers.length === 0 ? (

            /* No Approved Caregivers */
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <UserRound className="w-12 h-12 text-slate-300 mx-auto mb-4" />

              <h3 className="text-lg font-bold text-slate-700">
                No Approved Caregivers
              </h3>

              <p className="text-slate-500 mt-2">
                There are currently no approved caregivers available.
              </p>
            </div>

          ) : (

            /* Caregiver Cards */
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

              {caregivers.map((caregiver) => (

                <div
                  key={caregiver._id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
                >

                  {/* Caregiver Information */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
                      <UserRound className="w-7 h-7 text-[#059669]" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-[#14532D] truncate">
                        {caregiver.fullName}
                      </h3>

                      <span className="inline-flex mt-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                        Approved
                      </span>
                    </div>
                  </div>

                  {/* Caregiver Details */}
                  <div className="space-y-3 text-sm text-slate-600 mb-6">

                    <p className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#059669] shrink-0" />
                      {caregiver.email || "Not provided"}
                    </p>

                    <p className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#059669] shrink-0" />
                      {caregiver.phone || "Not provided"}
                    </p>

                    <p className="flex items-center gap-3">
                      <Award className="w-4 h-4 text-[#059669] shrink-0" />
                      {caregiver.qualification || "Qualification not provided"}
                    </p>

                    <p className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-[#059669] shrink-0" />
                      {caregiver.experience || 0} years experience
                    </p>

                    <p className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#059669] shrink-0" />
                      {caregiver.address || "Address not provided"}
                    </p>

                  </div>

                  {/* Elderly Selection and Request */}
                  <div className="border-t border-slate-100 pt-5">

                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Select Elderly Member
                    </label>

                    <select
                      value={selectedElderlyId}
                      onChange={(e) => {
                        setSelectedElderlyId(e.target.value);
                        setError("");
                      }}
                      className="w-full px-3 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:border-emerald-500 mb-4"
                    >
                      <option value="">
                        Choose elderly member
                      </option>

                      {connections.map((connection) => (
                        connection.elderlyId && (
                          <option
                            key={connection._id}
                            value={connection.elderlyId._id}
                          >
                            {connection.elderlyId.fullName}
                          </option>
                        )
                      ))}

                    </select>

                    <button
                      type="button"
                      onClick={() => handleSendRequest(caregiver._id)}
                      disabled={sendingId === caregiver._id}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#14532D] text-white font-semibold hover:bg-[#103b2d] transition disabled:opacity-60"
                    >
                      {sendingId === caregiver._id ? (
                        <>
                          <LoaderCircle className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <HeartHandshake className="w-5 h-5" />
                          <Send className="w-4 h-4" />
                          Request Caregiver
                        </>
                      )}
                    </button>

                  </div>
                </div>

              ))}

            </div>
          )}

        </main>
      </div>
    </div>
  );
}
