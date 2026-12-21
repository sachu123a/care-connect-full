
import { useEffect, useState } from "react";
import {
  UserRound,
  Phone,
  Mail,
  MapPin,
  Heart,
  Users,
  LoaderCircle,
  Link2,
  Send,
  CheckCircle2,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import {
  getMyFamilyConnectionsAPI,
  createFamilyConnectionRequestAPI,
} from "../../Services/AllApi";

export default function ConnectedElderly() {
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [connectionCode, setConnectionCode] = useState("");
  const [relationship, setRelationship] = useState("Family Member");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [requestError, setRequestError] = useState("");

  const getConnections = async () => {
    try {
      const result = await getMyFamilyConnectionsAPI();

      if (result.status === 200) {
        setConnections(result.data.connections || []);
      }
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message || "Unable to fetch family connections"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getConnections();
  }, []);

  const handleSendRequest = async (e) => {
    e.preventDefault();

    if (!connectionCode.trim()) {
      setRequestError("Please enter the connection code.");
      return;
    }

    try {
      setSending(true);
      setMessage("");
      setRequestError("");

      const result = await createFamilyConnectionRequestAPI({
        connectionCode: connectionCode.trim(),
        relationship,
      });

      if (result.status === 200 || result.status === 201) {
        setMessage(
          result.data.message || "Connection request sent successfully!"
        );
        setConnectionCode("");
        setRelationship("Family Member");
      }
    } catch (err) {
      console.log(err);
      setRequestError(
        err.response?.data?.message || "Unable to send connection request."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="family" />

      <div className="flex-1 min-w-0">
        <DashboardHeader />

        <main className="p-5 md:p-8 max-w-7xl mx-auto">
          <div className="mb-8">
            <p className="text-sm font-semibold text-[#059669] mb-2">
              FAMILY PORTAL
            </p>

            <h1 className="text-3xl font-extrabold text-[#14532D]">
              Connected Elderly
            </h1>

            <p className="text-slate-500 mt-2">
              Connect with elderly members and manage your family connections.
            </p>
          </div>

          {/* Send Connection Request */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-7 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                <Link2 className="w-6 h-6 text-[#059669]" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#14532D]">
                  Connect to an Elderly Member
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Enter the unique connection code shared by the elderly member.
                </p>
              </div>
            </div>

            <form onSubmit={handleSendRequest}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Elderly Connection Code
                  </label>

                  <input
                    type="text"
                    value={connectionCode}
                    onChange={(e) => setConnectionCode(e.target.value)}
                    placeholder="Example: CC-ELD-12345678"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Your Relationship
                  </label>

                  <select
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 bg-white"
                  >
                    <option value="Family Member">Family Member</option>
                    <option value="Son">Son</option>
                    <option value="Daughter">Daughter</option>
                    <option value="Brother">Brother</option>
                    <option value="Sister">Sister</option>
                    <option value="Spouse">Spouse</option>
                    <option value="Grandson">Grandson</option>
                    <option value="Granddaughter">Granddaughter</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {message && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  {message}
                </div>
              )}

              {requestError && (
                <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm">
                  {requestError}
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="mt-5 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#14532D] text-white font-semibold hover:bg-[#103b2d] transition disabled:opacity-60"
              >
                {sending ? (
                  <>
                    <LoaderCircle className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Connection Request
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Connected Members Count */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-7 flex items-center gap-4 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
              <Users className="w-7 h-7 text-[#059669]" />
            </div>

            <div>
              <p className="text-sm text-slate-500 font-medium">
                Total Connected Members
              </p>
              <h2 className="text-3xl font-extrabold text-[#14532D]">
                {connections.length}
              </h2>
            </div>
          </div>

          {/* Connected Members List */}
          <div>
            <h2 className="text-xl font-bold text-[#14532D] mb-5">
              My Connected Members
            </h2>

            {loading ? (
              <div className="flex justify-center py-16">
                <LoaderCircle className="w-8 h-8 animate-spin text-[#059669]" />
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-red-600">
                {error}
              </div>
            ) : connections.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                <Link2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-700">
                  No Connected Members
                </h3>
                <p className="text-slate-500 mt-2">
                  Send a connection request using an elderly member's unique code.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {connections.map((connection) => {
                  const elderly = connection.elderlyId;

                  if (!elderly) return null;

                  return (
                    <div
                      key={connection._id}
                      className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
                    >
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
                          <UserRound className="w-7 h-7 text-[#059669]" />
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-[#14532D] truncate">
                            {elderly.fullName}
                          </h3>
                          <p className="text-sm text-slate-500">
                            {connection.relationship}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 text-sm text-slate-600">
                        <p className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-[#059669] shrink-0" />
                          {elderly.email || "Not provided"}
                        </p>

                        <p className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-[#059669] shrink-0" />
                          {elderly.phone || "Not provided"}
                        </p>

                        <p className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-[#059669] shrink-0" />
                          {elderly.address || "Not provided"}
                        </p>

                        <p className="flex items-center gap-3">
                          <Heart className="w-4 h-4 text-[#059669] shrink-0" />
                          {elderly.age
                            ? `${elderly.age} years`
                            : "Age not provided"}
                          {elderly.gender && ` • ${elderly.gender}`}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100">
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-2 rounded-full">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          Connected
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
