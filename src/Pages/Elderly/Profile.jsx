import { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  HeartPulse,
  ShieldCheck,
  Users,
  Copy,
  KeyRound,
  Droplets,
  UserRound,
  Pencil,
  X,
  Save,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import {
  getMyElderlyProfileAPI,
  updateMyElderlyProfileAPI,
} from "../../Services/AllApi";

export default function ElderlyProfile() {
  const [elderly, setElderly] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    age: "",
    gender: "",
    address: "",
    bloodGroup: "",
    medicalConditions: "",
    emergencyContact: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getMyElderlyProfileAPI();

      setElderly(result.data.elderly);
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message || "Unable to load your profile."
      );
    } finally {
      setLoading(false);
    }
  };

  const showValue = (value) => {
    return value || "Not added yet";
  };

  const startEditing = () => {
    setFormData({
      fullName: elderly.fullName || "",
      phone: elderly.phone || "",
      age: elderly.age || "",
      gender: elderly.gender || "",
      address: elderly.address || "",
      bloodGroup: elderly.bloodGroup || "",
      medicalConditions: elderly.medicalConditions || "",
      emergencyContact: elderly.emergencyContact || "",
    });

    setSuccess("");
    setError("");
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const result = await updateMyElderlyProfileAPI({
        ...formData,
        age: Number(formData.age),
      });

      setElderly(result.data.elderly);
      setIsEditing(false);
      setSuccess("Your profile has been updated successfully.");

    } catch (err) {
      console.log(err);

      setError(
        err.response?.data?.message || "Unable to update your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const copyCode = async () => {
    if (!elderly?.connectionCode) return;

    try {
      await navigator.clipboard.writeText(elderly.connectionCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.log("Unable to copy code:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="elderly" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          large={true}
          title="My Personal Profile"
          subtitle="Your personal details, health information, and unique Family Connection Code"
          userName={elderly?.fullName || "Elderly Member"}
          userRole={`Elderly Member • Code: ${
            elderly?.connectionCode || "Not generated"
          }`}
          avatar={elderly?.profileImage || "/images/avatar-2.svg"}
        />

        <main className="p-4 sm:p-8 max-w-5xl space-y-7">

          {/* Loading */}
          {loading && (
            <div className="bg-white rounded-3xl border p-10 text-center">
              <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="font-semibold text-slate-600">
                Loading your profile...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
              <p className="font-bold text-red-700">{error}</p>

              {!isEditing && (
                <button
                  onClick={fetchProfile}
                  className="mt-4 px-5 py-2 rounded-lg bg-red-600 text-white font-bold"
                >
                  Try Again
                </button>
              )}
            </div>
          )}

          {/* Success */}
          {!loading && success && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-800 font-semibold">
              {success}
            </div>
          )}

          {!loading && elderly && (
            <>
              {/* Profile Header */}
              <div className="bg-white rounded-3xl border-2 border-slate-200/80 p-7 sm:p-9 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">

                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <img
                    src={elderly.profileImage || "/images/avatar-2.svg"}
                    alt={elderly.fullName}
                    className="w-28 h-28 rounded-3xl border-2 border-emerald-200 bg-emerald-50 object-cover"
                  />

                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-[#14532D] text-xs font-bold uppercase tracking-wider border border-emerald-200 mb-2">
                      <ShieldCheck className="w-4 h-4 text-[#059669]" />
                      Elderly Profile
                    </span>

                    <h2 className="text-3xl font-extrabold text-slate-900">
                      {elderly.fullName}
                    </h2>

                    <p className="text-lg font-bold text-[#059669] mt-0.5">
                      Age: {elderly.age ? `${elderly.age} Years Old` : "Not added yet"}
                    </p>

                    <p className="text-sm text-slate-500 mt-1">
                      Gender: {showValue(elderly.gender)}
                    </p>
                  </div>
                </div>

                {/* Connection Code */}
                <div className="p-5 rounded-2xl bg-emerald-50/80 border-2 border-emerald-200 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#059669] flex items-center gap-1.5">
                    <KeyRound className="w-4 h-4" />
                    My Family Connection Code
                  </p>

                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xl font-extrabold font-mono text-[#14532D] break-all">
                      {showValue(elderly.connectionCode)}
                    </span>

                    <button
                      type="button"
                      onClick={copyCode}
                      disabled={!elderly.connectionCode}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-[#14532D] hover:bg-emerald-100 disabled:opacity-50"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#059669]" />
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#059669]" />
                    Family connection count will appear here.
                  </p>
                </div>
              </div>

              {/* Edit Button */}
              {!isEditing && (
                <div className="flex justify-end">
                  <button
                    onClick={startEditing}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#103B2D] text-white font-bold hover:bg-[#14532D] transition"
                  >
                    <Pencil size={18} />
                    Edit Profile
                  </button>
                </div>
              )}

              {/* Edit Form */}
              {isEditing && (
                <form
                  onSubmit={handleUpdate}
                  className="bg-white rounded-3xl border-2 border-emerald-200 p-7 sm:p-9 shadow-sm space-y-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-extrabold text-slate-900">
                        Edit Your Profile
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Update your personal and health information.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setError("");
                      }}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Age
                      </label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        min="1"
                        max="120"
                        required
                        className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Gender
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                        className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 bg-white"
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Blood Group
                      </label>
                      <select
                        name="bloodGroup"
                        value={formData.bloodGroup}
                        onChange={handleChange}
                        className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 bg-white"
                      >
                        <option value="">Select Blood Group</option>
                        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                          (group) => (
                            <option key={group} value={group}>
                              {group}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Emergency Contact
                      </label>
                      <input
                        type="tel"
                        name="emergencyContact"
                        value={formData.emergencyContact}
                        onChange={handleChange}
                        className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Home Address
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        rows="3"
                        className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 resize-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Medical Conditions & Care Notes
                      </label>
                      <textarea
                        name="medicalConditions"
                        value={formData.medicalConditions}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Enter your medical conditions or important care notes..."
                        className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 resize-none"
                      />
                    </div>

                  </div>

                  <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setError("");
                      }}
                      disabled={saving}
                      className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#103B2D] text-white font-bold hover:bg-[#14532D] disabled:opacity-60"
                    >
                      <Save size={18} />
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </form>
              )}

              {/* Profile Details */}
              {!isEditing && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Contact Details */}
                    <div className="bg-white rounded-3xl border-2 border-slate-200/80 p-7 shadow-sm space-y-4">
                      <h3 className="text-xl font-extrabold text-slate-900">
                        Contact & Address
                      </h3>

                      <div className="space-y-4 text-base text-slate-700">

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-[#059669] mt-1 shrink-0" />
                          <div>
                            <p className="text-xs font-bold uppercase text-slate-500">
                              Home Address
                            </p>
                            <p className="font-semibold text-slate-900 mt-0.5">
                              {showValue(elderly.address)}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                          <Phone className="w-5 h-5 text-[#059669] mt-1 shrink-0" />
                          <div>
                            <p className="text-xs font-bold uppercase text-slate-500">
                              Phone Number
                            </p>
                            <p className="font-bold text-slate-900 mt-0.5">
                              {showValue(elderly.phone)}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                          <Mail className="w-5 h-5 text-[#059669] mt-1 shrink-0" />
                          <div>
                            <p className="text-xs font-bold uppercase text-slate-500">
                              Email Address
                            </p>
                            <p className="font-semibold text-slate-900 mt-0.5 break-all">
                              {showValue(elderly.email)}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                          <Phone className="w-5 h-5 text-[#059669] mt-1 shrink-0" />
                          <div>
                            <p className="text-xs font-bold uppercase text-slate-500">
                              Emergency Contact
                            </p>
                            <p className="font-semibold text-slate-900 mt-0.5">
                              {showValue(elderly.emergencyContact)}
                            </p>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Health Information */}
                    <div className="bg-white rounded-3xl border-2 border-slate-200/80 p-7 shadow-sm space-y-4">
                      <div className="flex items-center gap-2.5">
                        <HeartPulse className="w-6 h-6 text-[#059669]" />
                        <h3 className="text-xl font-extrabold text-slate-900">
                          Health Information
                        </h3>
                      </div>

                      <div className="space-y-4 text-base text-slate-700">

                        <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                          <p className="text-xs font-bold uppercase text-[#14532D] flex items-center gap-2">
                            <Droplets className="w-4 h-4" />
                            Blood Group
                          </p>
                          <p className="font-bold text-slate-900 mt-1">
                            {showValue(elderly.bloodGroup)}
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                          <p className="text-xs font-bold uppercase text-slate-500">
                            Medical Conditions & Care Notes
                          </p>
                          <p className="text-slate-800 mt-1 whitespace-pre-wrap">
                            {showValue(elderly.medicalConditions)}
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                          <p className="text-xs font-bold uppercase text-slate-500">
                            Allergies
                          </p>
                          <p className="font-semibold text-slate-900 mt-1">
                            Not added yet
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                          <p className="text-xs font-bold uppercase text-slate-500">
                            Primary Physician & Caregiver
                          </p>
                          <p className="font-semibold text-slate-900 mt-1">
                            Not assigned yet
                          </p>
                        </div>

                      </div>
                    </div>
                  </div>

                  {/* Profile Footer */}
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-start gap-3">
                    <UserRound className="w-6 h-6 text-[#059669] shrink-0" />
                    <div>
                      <h3 className="font-bold text-[#14532D]">
                        Your Profile Information
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Your personal details and health information are
                        retrieved from your CareConnect account. You can edit
                        and update these details whenever required.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}