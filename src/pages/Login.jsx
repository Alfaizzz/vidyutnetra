import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Eye, EyeOff, User, Lock, Shield, Zap, BarChart3 } from "lucide-react";
// 1. Import your new logo paths here
import jistokaLogo from "../assets/logos/jistoka-lockup.png";
import vidyutNetraLogo from "../assets/logos/vidyutnetra-new.png";
import loginBg from "../assets/images/login-bg.jpeg";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name: "Admin", role: "DISCOM Administrator", status: "Online" });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Background image container */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${loginBg})` }}
      />

      {/* Dark overlay */}
      {/* <div className="absolute inset-0 bg-[#0a1628]/60 backdrop-blur-[2px]" /> */}

      {/* Header */}
      {/* Header */}
      <div className="relative z-10 px-6 lg:px-10 pt-5 pb-3 flex items-center gap-6">
        {/* Jistoka Logo */}
        <div className="flex-shrink-0">
          <img
            src={jistokaLogo}
            alt="Jistoka Logo"
            className="h-32 w-56 object-cover"
          />
        </div>

        {/* Vertical Divider */}
        <div className="w-px h-20 bg-black/40 shrink-0" />

        {/* VidyutNetra Logo */}
        <div className="flex-shrink-0">
          <img
            src={vidyutNetraLogo}
            alt="VidyutNetra Logo"
            className="h-24 w-auto object-contain drop-shadow-[0_0_15px_rgba(0,195,255,0.4)]"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-4">
        <div className="w-full max-w-125">
          <div className="bg-[#0d1a3a]/90 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10">
            {/* Avatar */}
            <div className="flex justify-center mb-3">
              <div className="w-11 h-11 rounded-full bg-transparent flex items-center justify-center border-2 border-white/40">
                <User className="w-5 h-5 text-white/80" />
              </div>
            </div>

            <h2 className="text-center text-white text-base font-semibold mb-4">
              Sign In to Your Dashboard
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Username */}
              <div className="flex items-center bg-white rounded-lg overflow-hidden">
                <div className="px-3 py-2.5 bg-gray-100 border-r border-gray-200">
                  <User className="w-4 h-4 text-gray-500" />
                </div>
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="flex-1 px-3 py-2.5 outline-none text-gray-700 bg-white text-sm"
                />
              </div>

              {/* Password */}
              <div className="flex items-center bg-white rounded-lg overflow-hidden">
                <div className="px-3 py-2.5 bg-gray-100 border-r border-gray-200">
                  <Lock className="w-4 h-4 text-gray-500" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 px-3 py-2.5 outline-none text-gray-700 bg-white text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-3 py-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Remember Me / Forgot */}
              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="flex items-center gap-1.5 text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-white/30 bg-transparent accent-green-500"
                  />
                  Remember Me
                </label>
                <button
                  type="button"
                  className="text-blue-400 hover:text-blue-300"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-[#00c853] to-[#2962ff] text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity"
              >
                SIGN IN
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-3.5">
              
            </div>

          </div>
        </div>
      </div>

      {/* Feature Strip */}
      {/* Feature Strip */}
      <div className="relative z-10 px-6 pb-2">
        <div className="flex items-center justify-center gap-8 lg:gap-14 flex-wrap text-white/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full border border-blue-300/50 flex items-center justify-center shrink-0">
              <svg
                className="w-4 h-4 text-blue-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="3" />
                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
              </svg>
            </div>
            <div className="text-[10px] uppercase font-bold tracking-wide leading-tight">
              <div>SUB-3-METER</div>
              <div>THEFT LOCALIZATION</div>
              <div className="text-white/60 normal-case font-medium">
                Precision
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full border border-green-400/50 flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 text-green-400" />
            </div>
            <div className="text-[10px] uppercase font-bold tracking-wide leading-tight">
              <div>100% END-TO-END</div>
              <div>ACCOUNTABILITY</div>
              <div className="text-white/60 normal-case font-medium">
                Of Energy Flow
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full border border-red-300/50 flex items-center justify-center shrink-0">
              <BarChart3 className="w-4 h-4 text-red-400" />
            </div>
            <div className="text-[10px] uppercase font-bold tracking-wide leading-tight">
              <div>AT&C LOSS</div>
              <div>REDUCTION</div>
              <div className="text-white/60 normal-case font-medium">
                Up To 44%
              </div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center mt-3 mb-1.5">
          <p className="text-white/90 text-xs font-semibold">
            100% End-to-End Accountability of Electrical Energy Flow
          </p>
          <p className="text-green-400 text-xs italic font-semibold mt-0.5">
            &ldquo;From Source to Socket&rdquo;
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 bg-[#060d1a]/80 backdrop-blur border-t border-white/10 px-6 py-3 flex items-center justify-between flex-wrap gap-2 text-xs text-white/50">
        <div className="flex items-center gap-3">
          <Lock className="w-3.5 h-3.5" />
          <span>Secure</span>
          <span>|</span>
          <span>Intelligent</span>
          <span>|</span>
          <span>Accountable</span>
        </div>
        <div>
          Copyright © 2026 Jistoka Global Consulting And Services Pvt. Ltd.
        </div>
        <div className="text-cyan-400/70 hidden lg:block">
          Powering Transparency. Enabling Accountability. Securing Tomorrow.
        </div>
      </div>
    </div>
  );
}
