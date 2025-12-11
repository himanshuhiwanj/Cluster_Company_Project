import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiLogin } from "../utils/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!email || !password) {
      setMessage("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      const { user, token } = await apiLogin(email, password);
      login({ user, token });
      setLoading(false);
      navigate('/dashboard');
    } catch (err) {
      setMessage(err.message || 'Login failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      {/* Left Side - Branding & Content (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-start text-white px-12 py-16">
        <div className="mb-12">
          <div className="h-20 w-20 rounded-xl bg-gradient-to-br from-sky-600 to-cyan-400 flex items-center justify-center font-bold text-white text-3xl mb-6">
            ED
          </div>
          <h1 className="text-6xl font-bold mb-4">Welcome Back</h1>
          <p className="text-xl text-slate-300 mb-8">Sign in to continue your learning journey with EduOne</p>
          <div className="space-y-4 text-slate-300">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Continue your courses anytime</span>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Track your progress and achievements</span>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Access exclusive learning resources</span>
            </div>
          </div>
        </div>
        <p className="text-slate-400 text-sm">© 2025 EduOne. All rights reserved.</p>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <div className="w-full max-w-md">
          {/* Logo (Visible on mobile) */}
          <div className="lg:hidden text-center mb-8">
            <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-sky-600 to-cyan-400 flex items-center justify-center font-bold text-white text-2xl mx-auto mb-4">
              ED
            </div>
            <h1 className="text-3xl font-bold text-white">EduOne</h1>
            <p className="text-slate-400 mt-2">Learn • Practice • Grow</p>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Sign In</h2>
            <p className="text-slate-600 mb-8">Access your account and continue learning</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-3">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-4 border text-black border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition text-lg"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-3">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-4 border text-black border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition text-lg"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300" />
                  <span className="ml-2 text-slate-600">Remember me</span>
                </label>
                <a href="#forgot" className="text-sky-600 hover:text-sky-700 font-bold">
                  Forgot password?
                </a>
              </div>

              {message && (
                <div className={`p-4 rounded-lg text-sm font-bold ${
                  message.includes("Welcome") 
                    ? "bg-emerald-50 text-emerald-700" 
                    : "bg-rose-50 text-rose-700"
                }`}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 text-white font-bold py-4 rounded-xl transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500">or</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <button className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition font-semibold text-slate-900">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                Google
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition font-semibold text-slate-900">
                <img src="https://www.svgrepo.com/show/475700/microsoft-color.svg" alt="Microsoft" className="w-5 h-5" />
                Microsoft
              </button>
            </div>

            <p className="text-center text-slate-600 text-base">
              Don't have an account?{" "}
              <button
                onClick={() => navigate("/signup")}
                className="text-sky-600 hover:text-sky-700 font-bold"
              >
                Sign up
              </button>
            </p>
          </div>

          {/* Footer (Mobile only) */}
          <p className="lg:hidden text-center text-slate-400 text-sm mt-8">
            © 2025 EduOne. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
