import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ShieldAlert, Sparkles, Key, ArrowRight, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import Logo from '../components/Logo';

export default function Login({ setCurrentPage }) {
  const { setUserRole, setUserName } = useStore();
  const [selectedRole, setSelectedRole] = useState('user'); // 'user' | 'admin'
  const [nameInput, setNameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    // Let the logo load for 1.8 seconds to give a premium authentication experience
    setTimeout(() => {
      if (selectedRole === 'admin') {
        if (passwordInput === 'admin123') {
          setUserRole('admin');
          setUserName('System Administrator');
          setCurrentPage('admin');
        } else {
          setErrorMsg('Invalid Administrator Passcode. Please try again.');
          setIsSubmitting(false);
        }
      } else {
        // Customer login
        setUserRole('user');
        setUserName(nameInput.trim() || 'Guest Customer');
        setCurrentPage('home');
      }
    }, 1800);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-tr from-slate-50 via-cream-100 to-teal-50/70 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans select-none text-slate-800">
      {/* Decorative Glow Elements (Soft Colors for Light Theme) */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-teal-200/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-amber-200/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-xl z-10">
        <AnimatePresence mode="wait">
          {!isSubmitting ? (
            <motion.div
              key="login-form-container"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Brand Showcase */}
              <div className="flex flex-col items-center mb-6 text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className="mb-3"
                >
                  <Logo className="w-24 h-24 shadow-premium border-2 border-white" />
                </motion.div>
                
                <h1 className="text-3xl font-black tracking-tight text-slate-900">
                  Drisha <span className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">Platform</span>
                </h1>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1.5">
                  DTC Hardware & CVR Enersol Services
                </p>
              </div>

              {/* Login Card */}
              <div className="bg-white border border-slate-200/80 rounded-2xl shadow-premium p-6 md:p-8">
                <div className="text-center mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Access Portal</h2>
                  <p className="text-sm text-slate-500 mt-1">Select your profile to enter the store</p>
                </div>

                {/* Role Switcher tabs */}
                <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200/60 mb-6">
                  <button
                    type="button"
                    onClick={() => { setSelectedRole('user'); setErrorMsg(''); }}
                    className={`flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all duration-200 cursor-pointer ${
                      selectedRole === 'user'
                        ? 'bg-white text-primary-700 shadow-sm border border-slate-200/60'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <User className="w-4 h-4" />
                    Customer Hub
                  </button>
                  <button
                    type="button"
                    onClick={() => { setSelectedRole('admin'); setErrorMsg(''); }}
                    className={`flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all duration-200 cursor-pointer ${
                      selectedRole === 'admin'
                        ? 'bg-white text-secondary-600 shadow-sm border border-slate-200/60'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4" />
                    Admin Console
                  </button>
                </div>

                {/* Form fields */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <AnimatePresence mode="wait">
                    {selectedRole === 'user' ? (
                      <motion.div
                        key="user-inputs"
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 10, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="space-y-4"
                      >
                        <div>
                          <label htmlFor="name-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                            Your Name <span className="text-slate-400 font-normal">(Optional)</span>
                          </label>
                          <input
                            id="name-input"
                            type="text"
                            placeholder="e.g. Tanisha Goyal"
                            value={nameInput}
                            onChange={(e) => setNameInput(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition text-sm font-medium"
                          />
                        </div>
                        <div className="bg-primary-50/50 p-4 rounded-xl border border-primary-100 text-xs text-slate-600 leading-relaxed flex gap-2.5">
                          <Sparkles className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-primary-850">Customer Mode:</span> Browse premium handles, architectural fittings, switches, and request custom solar power grids.
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="admin-inputs"
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 10, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="space-y-4"
                      >
                        <div>
                          <label htmlFor="passcode-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                            Administrator Passcode
                          </label>
                          <div className="relative">
                            <input
                              id="passcode-input"
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter passcode"
                              value={passwordInput}
                              onChange={(e) => setPasswordInput(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-10 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-secondary-500 focus:ring-2 focus:ring-secondary-100 transition text-sm font-semibold"
                              required
                            />
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                            >
                              {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                            </button>
                          </div>
                        </div>
                        <div className="bg-secondary-50/50 p-4 rounded-xl border border-secondary-100 text-xs text-slate-600 leading-relaxed flex gap-2.5">
                          <Key className="w-4 h-4 text-secondary-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-secondary-800">Admin Mode:</span> Full dashboard permissions, order handling, complaint resolutions, and quote responses.
                            <p className="text-[10px] text-slate-500 mt-1 font-semibold">Test Passcode: <span className="text-secondary-600 bg-secondary-50 px-1 py-0.2 rounded border border-secondary-100 font-mono">admin123</span></p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Error Message */}
                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs font-bold text-rose-600 text-center"
                    >
                      {errorMsg}
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className={`w-full text-white font-bold py-3.5 rounded-lg text-sm shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer ${
                      selectedRole === 'admin'
                        ? 'bg-gradient-to-r from-secondary-500 to-secondary-650 hover:from-secondary-600 hover:to-secondary-700 hover:shadow-secondary-500/20'
                        : 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 hover:shadow-primary-600/20'
                    }`}
                  >
                    <span>{selectedRole === 'admin' ? 'Access Admin Console' : 'Enter Store'}</span>
                    <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </form>
              </div>
            </motion.div>
          ) : (
            /* Loading State with pulsing logo */
            <motion.div
              key="auth-loading-container"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-premium p-10 flex flex-col items-center justify-center max-w-sm mx-auto text-center"
            >
              {/* Rotating glowing container for logo */}
              <div className="relative mb-6">
                <div className="absolute -inset-2 bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-full opacity-20 blur-md animate-pulse duration-1000" />
                <motion.div
                  animate={{ 
                    scale: [1, 1.08, 1],
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 1.5,
                    ease: "easeInOut"
                  }}
                >
                  <Logo className="w-28 h-28 relative z-10 bg-white border border-slate-100 rounded-full p-2" />
                </motion.div>
              </div>

              <h3 className="text-lg font-extrabold text-slate-900 mt-2">
                {selectedRole === 'admin' ? 'Authenticating Admin...' : 'Personalizing Store...'}
              </h3>
              
              <div className="w-48 h-1.5 bg-slate-100 rounded-full mt-4 overflow-hidden relative border border-slate-200/50">
                <motion.div 
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                />
              </div>

              <p className="text-xs text-slate-400 font-semibold mt-3.5 tracking-wide animate-pulse">
                Setting up secure session...
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer info */}
        <p className="text-center text-slate-400 text-xs mt-8 font-semibold">
          &copy; {new Date().getFullYear()} Drisha Platform. All rights reserved.
        </p>
      </div>
    </div>
  );
}
