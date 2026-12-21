
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserCheck,
  Users,
  Stethoscope,
  CheckCircle2,
  ArrowRight,
  Link2,
  KeyRound,
} from "lucide-react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import { registerAPI } from "../../Services/AllApi";


export default function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("elderly");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [userData, setUserData] = useState({
    userName: "",
    email: "",
    phone: "",
    password: "",
    age: "",
    gender: "",
    address: "",
    medicalConditions: "",
  });

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    if (
      !userData.userName ||
      !userData.email ||
      !userData.password ||
      !userData.phone
    ) {
      setMessage("Please fill all required fields.");
      return;
    }

    if (role === "elderly") {
      if (
        !userData.age ||
        !userData.gender ||
        !userData.address
      ) {
        setMessage("Please complete all elderly profile details.");
        return;
      }
    }

    try {
      setLoading(true);

      const reqBody = {
        userName: userData.userName,
        email: userData.email,
        password: userData.password,
        role,
        phone: userData.phone,
        age: userData.age,
        gender: userData.gender,
        address: userData.address,
        medicalConditions: userData.medicalConditions,
      };

      const result = await registerAPI(reqBody);

      if (result.status === 201) {
        alert("Registration successful! Please login.");
        navigate("/login");
      }
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white";

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold uppercase tracking-wider text-[#059669]">
              Join CareConnect
            </span>

            <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Create Your CareConnect Account
            </h1>

            <p className="mt-3 text-base text-slate-600">
              Elderly members, independent family members, and caregivers
              can create their own accounts.
            </p>
          </div>

          <div className="mb-8 rounded-3xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white p-6 sm:p-7 shadow-lg space-y-5">
            <div className="flex items-center gap-3">
              <Link2 className="w-6 h-6 text-emerald-200" />
              <div>
                <h2 className="text-lg font-bold">
                  Family Connection Workflow
                </h2>
                <p className="text-sm text-emerald-100">
                  Family members use independent accounts.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-center text-xs">
              {[
                "Elderly Registration",
                "Unique Code Generated",
                "Family Registration",
                "Enter Connection Code",
                "Connection Request",
                "Profile Connected",
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-white/10 border border-white/20 p-3"
                >
                  <p className="font-bold text-emerald-200">
                    Step {index + 1}
                  </p>
                  <p className="mt-1 font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm">

            <form onSubmit={handleRegister} className="space-y-8">

              {/* Role selection */}
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-3">
                  1. Choose Your Registration Option
                </label>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                  {[
                    {
                      value: "elderly",
                      title: "Elderly Person",
                      Icon: UserCheck,
                      description: "Create your elderly care account.",
                    },
                    {
                      value: "family",
                      title: "Family Member",
                      Icon: Users,
                      description: "Create your independent family account.",
                    },
                    {
                      value: "caregiver",
                      title: "Caregiver",
                      Icon: Stethoscope,
                      description: "Register for caregiver approval.",
                    },
                  ].map(({ value, title, Icon, description }) => (
                    <label
                      key={value}
                      className={`cursor-pointer rounded-2xl border-2 p-5 flex items-start gap-3.5 ${
                        role === value
                          ? "border-[#059669] bg-emerald-50/60"
                          : "border-slate-200 bg-slate-50/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name="registerRole"
                        value={value}
                        checked={role === value}
                        onChange={() => setRole(value)}
                        className="mt-1 accent-[#14532D]"
                      />

                      <div>
                        <div className="flex items-center gap-2 font-bold text-[#14532D]">
                          <Icon className="w-4 h-4 text-[#059669]" />
                          {title}
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          {description}
                        </p>
                      </div>
                    </label>
                  ))}

                </div>
              </div>

              {/* Account details */}
              <div className="pt-6 border-t border-slate-100">

                <h3 className="text-sm font-bold text-slate-900 mb-4">
                  2. Account Credentials
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="userName"
                      value={userData.userName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={userData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={userData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Password *
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={userData.password}
                      onChange={handleChange}
                      placeholder="Create a strong password"
                      className={inputClass}
                      minLength={6}
                      required
                    />
                  </div>

                </div>
              </div>

              {/* Elderly information */}
              {role === "elderly" && (
                <div className="pt-6 border-t border-slate-100">

                  <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-5 space-y-4">

                    <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
                      <UserCheck className="w-4 h-4 text-[#059669]" />
                      Elderly Person Profile Details
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2">
                          Age *
                        </label>
                        <input
                          type="number"
                          name="age"
                          value={userData.age}
                          onChange={handleChange}
                          placeholder="Enter age"
                          className={inputClass}
                          min="1"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2">
                          Gender *
                        </label>
                        <select
                          name="gender"
                          value={userData.gender}
                          onChange={handleChange}
                          className={inputClass}
                        >
                          <option value="">Select gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-600 mb-2">
                          Home Address *
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={userData.address}
                          onChange={handleChange}
                          placeholder="Enter your home address"
                          className={inputClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-600 mb-2">
                          Medical Conditions
                        </label>
                        <textarea
                          name="medicalConditions"
                          value={userData.medicalConditions}
                          onChange={handleChange}
                          placeholder="Enter relevant medical information"
                          className={inputClass}
                          rows="3"
                        />
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {role === "family" && (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <Users className="w-5 h-5 text-[#059669]" />
                    Family Member Account
                  </div>
                  <p className="text-sm text-slate-600 mt-2">
                    After registration, you can connect to an elderly
                    member using their Family Connection Code.
                  </p>
                </div>
              )}

              {role === "caregiver" && (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <Stethoscope className="w-5 h-5 text-[#059669]" />
                    Caregiver Registration
                  </div>
                  <p className="text-sm text-slate-600 mt-2">
                    Your caregiver joining application and qualifications
                    will be submitted for administrator approval.
                  </p>
                </div>
              )}

              {message && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                  {message}
                </div>
              )}

              {/* Submit */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold text-sm shadow-md hover:opacity-95 disabled:opacity-60"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {loading ? "Creating Account..." : "Create CareConnect Account"}
                </button>

                <div className="text-sm text-slate-600">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1 font-bold text-[#14532D]"
                  >
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

              </div>

            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
