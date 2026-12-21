import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HeartPulse,
  Mail,
  Lock,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Users,
  ArrowRight,
  LogIn,
} from "lucide-react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import { loginAPI } from "../../Services/AllApi";

export default function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("elderly");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter your email and password");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const result = await loginAPI({
        email,
        password,
        role,
      });

      if (result.status === 200) {
        localStorage.setItem("token", result.data.token);
        localStorage.setItem("user", JSON.stringify(result.data.user));

        setMessage("Login successful!");

        if (role === "elderly") {
          navigate("/elderly/dashboard");
        } else if (role === "family") {
          navigate("/family/dashboard");
        } else if (role === "caregiver") {
          navigate("/caregiver/dashboard");
        } else if (role === "admin") {
          navigate("/admin/dashboard");
        }
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { value: "elderly", label: "Elderly Person", icon: UserCheck },
    { value: "family", label: "Family Member", icon: Users },
    { value: "caregiver", label: "Caregiver", icon: Stethoscope },
    { value: "admin", label: "Admin", icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#14532D] via-[#166534] to-[#059669] text-white p-8 sm:p-10 flex flex-col justify-between shadow-xl">
              <div>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-bold uppercase tracking-wider text-emerald-100">
                  <HeartPulse className="w-4 h-4 text-emerald-300" />
                  CareConnect Access
                </div>

                <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Welcome Back to Your Care Circle
                </h1>

                <p className="mt-4 text-emerald-50/90 text-sm sm:text-base leading-relaxed">
                  Every CareConnect role has its own dedicated login option
                  and workspace.
                </p>

                <div className="mt-8 rounded-2xl bg-white/10 border border-white/20 p-5 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                    Independent Family Accounts
                  </p>
                  <p className="text-sm text-white/95 leading-relaxed">
                    Family members can sign in using their own email and
                    password and connect with elderly members using a unique
                    Family Connection Code.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                  CareConnect Portals
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link to="/elderly/dashboard" className="px-3 py-3 rounded-xl bg-white text-[#14532D] text-xs font-bold text-center">
                    Elderly Portal →
                  </Link>
                  <Link to="/family/dashboard" className="px-3 py-3 rounded-xl bg-emerald-300 text-[#14532D] text-xs font-bold text-center">
                    Family Portal →
                  </Link>
                  <Link to="/caregiver/dashboard" className="px-3 py-3 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-bold text-center">
                    Caregiver Portal →
                  </Link>
                  <Link to="/login" className="px-3 py-3 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-bold text-center">
  Admin Login →
</Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-sm">

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Sign In to CareConnect
              </h2>

              <p className="mt-1.5 text-sm text-slate-600">
                Choose your role and enter your account credentials.
              </p>

              <form onSubmit={handleLogin} className="mt-7 space-y-6">

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-3">
                    Select Account Role
                  </label>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {roles.map((item) => {
                      const Icon = item.icon;

                      return (
                        <label
                          key={item.value}
                          className={`cursor-pointer rounded-2xl border-2 p-3.5 text-center transition-all ${
                            role === item.value
                              ? "border-[#059669] bg-emerald-50"
                              : "border-slate-200 bg-slate-50 hover:border-emerald-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name="loginRole"
                            value={item.value}
                            checked={role === item.value}
                            onChange={(e) => setRole(e.target.value)}
                            className="sr-only"
                          />

                          <Icon className="w-5 h-5 text-[#14532D] mx-auto" />

                          <span className="mt-2 block text-xs font-bold text-[#14532D]">
                            {item.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@careconnect.health"
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      Password
                    </label>

                    <Link to="/contact" className="text-xs font-semibold text-[#059669]">
                      Forgot password?
                    </Link>
                  </div>

                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />

                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-[#059669] focus:bg-white"
                    />
                  </div>
                </div>

                {message && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-800">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] text-white font-bold text-sm shadow-md hover:opacity-95 transition-all disabled:opacity-60"
                >
                  <LogIn className="w-4 h-4" />
                  {loading ? "Logging in..." : "Login to Dashboard"}
                </button>

              </form>

              <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
                <span className="text-slate-600">
                  New to CareConnect?
                </span>

                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 font-bold text-[#14532D]"
                >
                  Create an Account
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}