import React, { useState } from 'react';
import { ShieldCheck, Activity, Eye, EyeOff, ShoppingBag, Check } from 'lucide-react';
import { SignUpModal } from './SignUpModal';
import { PrivacyPolicyModal } from '../legal/PrivacyPolicyModal';
import { TermsOfServiceModal } from '../legal/TermsOfServiceModal';

interface LoginViewProps {
  onLogin: (module?: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('admin@kutumba.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [selectedModule, setSelectedModule] = useState('Beauty Salon');

  // Modal states
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const modules = [
    {
      name: 'Mart',
      image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=80',
    },
    {
      name: 'Restaurant',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&auto=format&fit=crop&q=80',
    },
    {
      name: 'Hotel',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=500&auto=format&fit=crop&q=80',
    },
    {
      name: 'Medicine Clinic',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=500&auto=format&fit=crop&q=80',
    },
    {
      name: 'Beauty Salon',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&auto=format&fit=crop&q=80',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedModule);
  };

  return (
    <div className="min-h-screen w-full bg-[#1e1b4b] p-3 md:p-6 lg:p-8 flex items-center justify-center">
      <div className="w-full max-w-[1440px] bg-[#272169] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col lg:flex-row min-h-[780px]">
        {/* Left Brand Panel */}
        <div className="w-full lg:w-[58%] p-8 md:p-12 lg:p-14 flex flex-col justify-between text-white relative overflow-hidden bg-gradient-to-br from-[#2a1f7a] via-[#221764] to-[#1c1350]">
          {/* Subtle background circles */}
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Top: Logo */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shadow-md">
                <ShoppingBag className="w-5 h-5 text-[#2a1f7a] fill-[#2a1f7a]/20" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Kutumba ERP</span>
            </div>

            {/* Headline */}
            <div className="mt-10">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15]">
                Enterprise<br />operations,<br />unified.
              </h1>
              <p className="mt-4 text-purple-200/80 text-sm md:text-base leading-relaxed max-w-lg">
                Streamline your workflow with the industry's most powerful integrated management system. Built for scale, designed for simplicity.
              </p>
            </div>

            {/* Badges */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              <div className="bg-[#1f1654]/70 border border-white/10 rounded-2xl p-4 flex items-start gap-3 backdrop-blur-sm">
                <div className="mt-0.5 w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-300">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-wider uppercase text-white">SOC2 TYPE II</h4>
                  <p className="text-[11px] text-purple-200/70 mt-0.5 leading-tight">
                    Bank-grade security compliance across all modules.
                  </p>
                </div>
              </div>

              <div className="bg-[#1f1654]/70 border border-white/10 rounded-2xl p-4 flex items-start gap-3 backdrop-blur-sm">
                <div className="mt-0.5 w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-300">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-wider uppercase text-white">99.9% UP-TIME</h4>
                  <p className="text-[11px] text-purple-200/70 mt-0.5 leading-tight">
                    Uninterrupted mission-critical business continuity.
                  </p>
                </div>
              </div>
            </div>

            {/* Modules Visual Cards */}
            <div className="mt-8">
              <div className="flex flex-wrap gap-3">
                {/* Row 1: Mart, Restaurant */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 w-full">
                  {modules.map((m) => {
                    const isSelected = selectedModule === m.name;
                    return (
                      <button
                        key={m.name}
                        type="button"
                        onClick={() => setSelectedModule(m.name)}
                        className={`group flex flex-col items-center text-left transition-all duration-200 transform hover:scale-[1.03] ${
                          isSelected ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-[#221764]' : 'opacity-85 hover:opacity-100'
                        }`}
                      >
                        <div className="w-full h-20 rounded-xl overflow-hidden relative shadow-md bg-slate-800">
                          <img
                            src={m.image}
                            alt={m.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors" />
                          {isSelected && (
                            <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                            </div>
                          )}
                        </div>
                        <span className="mt-2 text-xs font-medium text-white/90 text-center">{m.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="mt-12 pt-6 border-t border-white/10 flex items-center gap-10">
            <div>
              <div className="text-2xl font-bold tracking-tight text-white">3+</div>
              <div className="text-[11px] font-semibold text-purple-300/70 uppercase tracking-wider">MODULES</div>
            </div>
            <div>
              <div className="text-2xl font-bold tracking-tight text-white">99%</div>
              <div className="text-[11px] font-semibold text-purple-300/70 uppercase tracking-wider">UPTIME</div>
            </div>
            <div>
              <div className="text-2xl font-bold tracking-tight text-white">256-bit</div>
              <div className="text-[11px] font-semibold text-purple-300/70 uppercase tracking-wider">ENCRYPTED</div>
            </div>
          </div>
        </div>

        {/* Right Auth Panel */}
        <div className="w-full lg:w-[42%] relative flex items-center justify-center p-6 md:p-10 lg:p-12 bg-slate-900">
          {/* Background image warehouse with glass effect */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity filter blur-[1px]"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&auto=format&fit=crop&q=80")',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/60 to-slate-900/40" />

          {/* Floating Login Card */}
          <div className="relative z-10 w-full max-w-md bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-white/80 overflow-hidden">
            {/* Geometric accents in corners */}
            <div className="absolute top-0 left-0 w-16 h-16 pointer-events-none opacity-40">
              <svg viewBox="0 0 100 100" className="w-full h-full text-indigo-200 fill-current">
                <polygon points="0,0 100,0 0,100" />
                <polygon points="20,0 80,0 0,60" fill="#c7d2fe" />
              </svg>
            </div>
            <div className="absolute bottom-0 right-0 w-20 h-20 pointer-events-none opacity-30">
              <svg viewBox="0 0 100 100" className="w-full h-full text-indigo-300 fill-current">
                <polygon points="100,0 100,100 0,100" />
                <polygon points="60,100 100,100 100,40" fill="#818cf8" />
              </svg>
            </div>

            <div className="relative">
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Nice to see you again</h2>
              <p className="mt-1.5 text-xs md:text-sm text-gray-500">
                Please enter your credentials to access your workspace.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                {/* User ID / Email */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    User ID or Email
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Email or phone number"
                    className="w-full px-4 py-3 bg-white text-gray-800 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#3730a3] focus:border-transparent transition-all placeholder:text-gray-400"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full pl-4 pr-11 py-3 bg-white text-gray-800 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#3730a3] focus:border-transparent transition-all placeholder:text-gray-400"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={rememberMe}
                      onClick={() => setRememberMe(!rememberMe)}
                      className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${
                        rememberMe ? 'bg-[#3730a3]' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out mt-0.5 ${
                          rememberMe ? 'translate-x-4 ml-0.5' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                    <span className="text-xs text-gray-600 font-medium">Remember me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => alert('Password reset link sent to registered email.')}
                    className="text-xs font-medium text-[#3730a3] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Sign in Button */}
                <button
                  type="submit"
                  className="w-full mt-2 py-3.5 px-4 bg-[#3730a3] hover:bg-[#312e81] active:bg-[#282568] text-white text-sm font-semibold rounded-xl shadow-lg shadow-indigo-900/20 transition-all duration-150 cursor-pointer"
                >
                  Sign in
                </button>

                {/* Sign up */}
                <div className="text-center pt-2">
                  <span className="text-xs text-gray-500">Don't have an account? </span>
                  <button
                    type="button"
                    onClick={() => setIsSignUpOpen(true)}
                    className="text-xs font-semibold text-[#3730a3] hover:underline cursor-pointer"
                  >
                    Sign up now
                  </button>
                </div>

                {/* Legal links */}
                <div className="pt-6 text-center flex items-center justify-center gap-2 text-[11px] text-gray-400">
                  <button
                    type="button"
                    onClick={() => setIsPrivacyOpen(true)}
                    className="hover:text-gray-600 hover:underline cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => setIsTermsOpen(true)}
                    className="hover:text-gray-600 hover:underline cursor-pointer"
                  >
                    Terms of Service
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Modals */}
      <SignUpModal
        isOpen={isSignUpOpen}
        onClose={() => setIsSignUpOpen(false)}
        onCompleteSignUp={(mod) => {
          setIsSignUpOpen(false);
          onLogin(mod);
        }}
      />

      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      <TermsOfServiceModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
      />
    </div>
  );
};
