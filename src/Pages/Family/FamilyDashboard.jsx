
import { useEffect, useState } from "react";
import {
  Users,
  UserRound,
  Link2,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import { getMyFamilyConnectionsAPI } from "../../Services/AllApi";

export default function FamilyDashboard() {
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const result = await getMyFamilyConnectionsAPI();

        if (result.status === 200) {
          setConnections(result.data.connections || []);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchConnections();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="family" />

      <div className="flex-1 min-w-0">
        <DashboardHeader />

        <main className="p-5 md:p-8 max-w-7xl mx-auto">
          <div className="mb-8">
            <p className="text-sm font-bold text-[#059669]">
              FAMILY CARE PORTAL
            </p>
            <h1 className="text-3xl font-extrabold text-[#14532D] mt-2">
              Family Dashboard
            </h1>
            <p className="text-slate-500 mt-2">
              Stay connected and keep track of your loved one's care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                <Users className="w-6 h-6 text-[#059669]" />
              </div>
              <p className="text-sm text-slate-500 mt-4">
                Connected Elderly Members
              </p>
              <h2 className="text-3xl font-extrabold text-[#14532D] mt-1">
                {loading ? "..." : connections.length}
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <HeartHandshake className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-sm text-slate-500 mt-4">
                Family Connection
              </p>
              <h2 className="text-lg font-bold text-[#14532D] mt-2">
                {connections.length > 0 ? "Connected" : "Not Connected"}
              </h2>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#14532D]">
                  My Elderly Members
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Your accepted family connections.
                </p>
              </div>

              <Link
                to="/family/connected-elderly"
                className="text-sm font-bold text-[#059669] flex items-center gap-2"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <p className="text-slate-500 py-6">Loading connections...</p>
            ) : connections.length === 0 ? (
              <div className="text-center py-10">
                <UserRound className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-slate-700">
                  No connected members yet
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  Connect using an elderly member's unique connection code.
                </p>
                <Link
                  to="/family/connected-elderly"
                  className="inline-flex mt-5 px-5 py-3 rounded-xl bg-[#14532D] text-white text-sm font-bold"
                >
                  View Connections
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {connections.slice(0, 3).map((connection) => {
                  const elderly = connection.elderlyId;

                  if (!elderly) return null;

                  return (
                    <div
                      key={connection._id}
                      className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                          <UserRound className="w-6 h-6 text-[#059669]" />
                        </div>
                        <div>
                          <h3 className="font-bold text-[#14532D]">
                            {elderly.fullName}
                          </h3>
                          <p className="text-sm text-slate-500">
                            {connection.relationship}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-2 rounded-full">
                        Accepted
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-7 bg-gradient-to-r from-[#14532D] to-[#059669] rounded-2xl p-6 text-white">
            <div className="flex items-center gap-3">
              <Link2 className="w-7 h-7" />
              <div>
                <h2 className="text-lg font-bold">Stay Connected</h2>
                <p className="text-sm text-emerald-50 mt-1">
                  View your connected elderly members and their care information.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
