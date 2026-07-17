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
<div className="relative z-10 px-6 lg:px-12 pt-8 pb-6">
  
  <div className="flex items-center justify-between">
    
    {/* Left: Jistoka Logo - Top Left Corner */}
    <div className="flex-shrink-0 -ml-10">
      <img
        src={jistokaLogo}
        alt="Jistoka Logo"
        className="h-40 w-auto object-contain scale-x-[1.35] scale-y-100"
      />
    </div>

    {/* Vertical Divider */}
    <div className="w-px h-30 bg-black/40 mx-10 hidden lg:block" />

    {/* Center: VidyutNetra Logo - Bigger & Centered */}
    <div className="flex-1 flex justify-center -ml-12 lg:-ml-80">
      <div className="flex flex-col items-center">
        <img
          src={vidyutNetraLogo}
          alt="VidyutNetra Logo"
          className="h-28 md:h-32 lg:h-36 w-auto object-contain drop-shadow-[0_0_20px_rgba(0,195,255,0.4)]"
        />
      </div>
    </div>

  </div>
</div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          {/* Login Card */}
          <div className="bg-[#0d1a3a]/90 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/10">
            {/* Avatar */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-[#1a2d5e] flex items-center justify-center border-2 border-white/20">
                <User className="w-8 h-8 text-white/70" />
              </div>
            </div>

            <h2 className="text-center text-white text-xl font-semibold mb-6">
              Sign In to Your Dashboard
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username */}
              <div className="flex items-center bg-white rounded-lg overflow-hidden">
                <div className="px-4 py-3 bg-gray-100 border-r border-gray-200">
                  <User className="w-5 h-5 text-gray-500" />
                </div>
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="flex-1 px-4 py-3 outline-none text-gray-700 bg-white"
                />
              </div>

              {/* Password */}
              <div className="flex items-center bg-white rounded-lg overflow-hidden">
                <div className="px-4 py-3 bg-gray-100 border-r border-gray-200">
                  <Lock className="w-5 h-5 text-gray-500" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 px-4 py-3 outline-none text-gray-700 bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 py-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Remember Me / Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-white/30 bg-transparent accent-green-500"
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
                className="w-full py-3.5 bg-gradient-to-r from-[#00c853] to-[#2962ff] text-white font-bold text-sm uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity"
              >
                SIGN IN
              </button>
            </form>

            {/* Divider */}
            {/* <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-white/20" />
              <span className="text-white/50 text-xs">or sign in with</span>
              <div className="flex-1 h-px bg-white/20" />
            </div> */}

            {/* Social Login */}
            {/* <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Microsoft', icon: '⊞' },
                { name: 'Google', icon: 'G' },
                { name: 'GitHub', icon: '⬡' },
              ].map((provider) => (
                <button
                  key={provider.name}
                  type="button"
                  className="flex items-center justify-center gap-2 py-2.5 bg-white rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg">{provider.icon}</span>
                  {provider.name}
                </button>
              ))}
            </div> */}
          </div>
        </div>
      </div>

      {/* Feature Strip */}
      <div className="relative z-10 px-6 pb-4">
        <div className="flex items-center justify-center gap-8 lg:gap-16 flex-wrap text-white/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
              <svg
                className="w-5 h-5"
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
            <div className="text-xs uppercase font-bold tracking-wide">
              <div>SUB-3-METER</div>
              <div>THEFT LOCALIZATION</div>
              <div className="text-white/60">PRECISION</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-green-400/40 flex items-center justify-center">
              <Shield className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-xs uppercase font-bold tracking-wide">
              <div>100% END-TO-END</div>
              <div>ACCOUNTABILITY</div>
              <div className="text-white/60">OF ENERGY FLOW</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-red-400" />
            </div>
            <div className="text-xs uppercase font-bold tracking-wide">
              <div>AT&C LOSS</div>
              <div>REDUCTION</div>
              <div className="text-white/60">UP TO 44%</div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center mt-4 mb-2">
          <p className="text-white/90 text-sm font-semibold">
            100% End-to-End Accountability of Electrical Energy Flow
          </p>
          <p className="text-green-400 text-sm italic font-semibold mt-1">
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
