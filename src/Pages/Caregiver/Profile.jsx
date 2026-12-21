
import { useEffect, useState } from "react";
import {
  Award,
  Clock,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  UserRound,
  LoaderCircle,
  Pencil,
  Save,
  X,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import DashboardHeader from "../../Components/DashboardHeader";
import {
  getMyCaregiverProfileAPI,
  updateMyCaregiverProfileAPI,
} from "../../Services/AllApi";

export default function CaregiverProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    qualification: "",
    experience: 0,
    address: "",
  });

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const result = await getMyCaregiverProfileAPI();

      if (result.status === 200) {
        const caregiver =
          result.data.caregiver ||
          result.data.profile ||
          result.data;

        setProfile(caregiver);

        setFormData({
          fullName: caregiver.fullName || "",
          phone: caregiver.phone || "",
          qualification: caregiver.qualification || "",
          experience: caregiver.experience ?? 0,
          address: caregiver.address || "",
        });
      }
    } catch (error) {
      console.log(error);
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to load caregiver profile."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEdit = () => {
    setSuccessMessage("");
    setErrorMessage("");

    setFormData({
      fullName: profile.fullName || "",
      phone: profile.phone || "",
      qualification: profile.qualification || "",
      experience: profile.experience ?? 0,
      address: profile.address || "",
    });

    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setErrorMessage("");
    setFormData({
      fullName: profile.fullName || "",
      phone: profile.phone || "",
      qualification: profile.qualification || "",
      experience: profile.experience ?? 0,
      address: profile.address || "",
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setErrorMessage("Name and phone number are required.");
      return;
    }

    if (
      formData.experience === "" ||
      !Number.isFinite(Number(formData.experience)) ||
      Number(formData.experience) < 0
    ) {
      setErrorMessage("Enter a valid experience.");
      return;
    }

    try {
      setSaving(true);
      setErrorMessage("");
      setSuccessMessage("");

      const result = await updateMyCaregiverProfileAPI({
        ...formData,
        experience: Number(formData.experience),
      });

      if (result.status === 200) {
        const updatedCaregiver =
          result.data.caregiver ||
          result.data.profile;

        if (updatedCaregiver) {
          setProfile(updatedCaregiver);
          setFormData({
            fullName: updatedCaregiver.fullName || "",
            phone: updatedCaregiver.phone || "",
            qualification: updatedCaregiver.qualification || "",
            experience: updatedCaregiver.experience ?? 0,
            address: updatedCaregiver.address || "",
          });
        } else {
          await fetchProfile();
        }

        setIsEditing(false);
        setSuccessMessage("Your profile has been updated successfully!");
      }
    } catch (error) {
      console.log(error);
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to update your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const statusStyle = {
    approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    rejected: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <Sidebar portal="caregiver" />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader
          title="My Caregiver Profile"
          subtitle="Your professional information and caregiver registration details"
          userName={profile?.fullName || "Caregiver"}
          userRole="Caregiver"
          avatar="/images/avatar-1.svg"
        />

        <main className="p-4 sm:p-8 max-w-5xl w-full space-y-7">

          {loading && (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
              <LoaderCircle className="w-9 h-9 text-emerald-600 animate-spin mx-auto" />
              <p className="mt-4 text-slate-500 font-medium">
                Loading your profile...
              </p>
            </div>
          )}

          {!loading && errorMessage && !profile && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-red-700">
              <p>{errorMessage}</p>
              <button
                onClick={fetchProfile}
                className="mt-3 font-bold underline"
              >
                Try again
              </button>
            </div>
          )}

          {!loading && profile && (
            <>
              {successMessage && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-700 font-medium">
                  {successMessage}
                </div>
              )}

              {errorMessage && (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-red-700 font-medium">
                  {errorMessage}
                </div>
              )}

              {/* Main profile card */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">

                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="w-24 h-24 rounded-3xl border-2 border-emerald-200 bg-emerald-50 flex items-center justify-center">
                    <UserRound className="w-12 h-12 text-emerald-700" />
                  </div>

                  <div>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border mb-2 ${
                      statusStyle[profile.status] ||
                      "bg-slate-50 text-slate-600 border-slate-200"
                    }`}>
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {profile.status
                        ? `${profile.status.charAt(0).toUpperCase()}${profile.status.slice(1)} Caregiver`
                        : "Caregiver"}
                    </div>

                    <h2 className="text-2xl font-extrabold text-slate-900">
                      {profile.fullName}
                    </h2>

                    <p className="text-base font-semibold text-[#059669]">
                      CareConnect Registered Caregiver
                    </p>

                    <p className="text-sm text-slate-500 mt-2 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#059669]" />
                      {profile.address || "Address not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="space-y-3 text-sm text-slate-600 bg-slate-50 p-5 rounded-2xl border border-slate-200/70">
                    <p className="flex items-center gap-2 font-medium break-all">
                      <Phone className="w-4 h-4 text-[#059669] shrink-0" />
                      {profile.phone || "Phone not provided"}
                    </p>

                    <p className="flex items-center gap-2 font-medium break-all">
                      <Mail className="w-4 h-4 text-[#059669] shrink-0" />
                      {profile.email || "Email not provided"}
                    </p>
                  </div>

                  {!isEditing && (
                    <button
                      onClick={handleEdit}
                      className="flex items-center justify-center gap-2 bg-[#103b2d] hover:bg-[#14532D] text-white px-5 py-3 rounded-xl font-bold transition"
                    >
                      <Pencil className="w-4 h-4" />
                      Edit Profile
                    </button>
                  )}
                </div>
              </div>

              {/* Edit profile form */}
              {isEditing && (
                <form
                  onSubmit={handleSave}
                  className="bg-white rounded-3xl border border-emerald-200 p-6 sm:p-8 shadow-sm space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      Edit Your Profile
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Update your professional and contact information.
                    </p>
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
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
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
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Qualification
                      </label>
                      <input
                        type="text"
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        placeholder="e.g. Diploma in Nursing"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Experience (Years)
                      </label>
                      <input
                        type="number"
                        name="experience"
                        min="0"
                        step="0.5"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Address
                      </label>
                      <textarea
                        name="address"
                        rows="3"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter your address"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-end">
                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={saving}
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 disabled:opacity-50"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#103b2d] hover:bg-[#14532D] text-white font-bold disabled:opacity-60"
                    >
                      {saving ? (
                        <LoaderCircle className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </form>
              )}

              {/* Profile information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Qualifications */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Award className="w-5 h-5 text-[#059669]" />
                    <h3 className="text-lg font-bold text-slate-900">
                      Qualifications & Experience
                    </h3>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Qualification
                    </p>
                    <p className="font-semibold text-slate-900 mt-2">
                      {profile.qualification || "Not provided"}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Experience
                    </p>
                    <p className="font-semibold text-slate-900 mt-2">
                      {profile.experience ?? 0} Years
                    </p>
                  </div>
                </div>

                {/* Contact and location */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-5 h-5 text-[#059669]" />
                    <h3 className="text-lg font-bold text-slate-900">
                      Contact & Location
                    </h3>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
                    <p className="text-xs font-bold uppercase text-[#14532D]">
                      Registered Email
                    </p>
                    <p className="font-semibold text-slate-900 mt-2 break-all">
                      {profile.email || "Not provided"}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Phone Number
                    </p>
                    <p className="font-semibold text-slate-900 mt-2">
                      {profile.phone || "Not provided"}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Address
                    </p>
                    <p className="font-semibold text-slate-900 mt-2">
                      {profile.address || "Not provided"}
                    </p>
                  </div>
                </div>

              </div>
            </>
          )}

        </main>
      </div>
    </div>
  );
}
