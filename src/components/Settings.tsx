import React, { useState } from 'react';
import { Moon, Sun, User, Lock, Mail, Save, LogOut } from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

export const Settings: React.FC<SettingsProps> = ({ theme, setTheme }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`${isLogin ? 'Login' : 'Signup'} successful for ${username}`);
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-[#0a0a0b] dark:bg-white transition-colors duration-300">
      <div className="max-w-2xl mx-auto space-y-12">
        <header>
          <h2 className="text-3xl font-bold tracking-tight mb-2 dark:text-black">Settings</h2>
          <p className="text-white/40 dark:text-black/40">Manage your account and app preferences.</p>
        </header>

        {/* Theme Section */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 dark:text-black/30">Appearance</h3>
          <div className="bg-white/5 dark:bg-black/5 p-6 rounded-2xl border border-white/10 dark:border-black/10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {theme === 'dark' ? <Moon className="w-6 h-6 text-indigo-400" /> : <Sun className="w-6 h-6 text-amber-500" />}
              <div>
                <p className="font-semibold dark:text-black">Theme Mode</p>
                <p className="text-sm text-white/40 dark:text-black/40">Switch between light and dark interface.</p>
              </div>
            </div>
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="bg-white/10 dark:bg-black/10 px-4 py-2 rounded-lg font-medium hover:bg-white/20 dark:hover:bg-black/20 transition-colors dark:text-black"
            >
              Toggle {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </section>

        {/* Auth Section */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 dark:text-black/30">Account</h3>
          <div className="bg-white/5 dark:bg-black/5 p-8 rounded-2xl border border-white/10 dark:border-black/10">
            <div className="flex mb-8 bg-white/5 dark:bg-black/5 p-1 rounded-xl">
              <button 
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${isLogin ? 'bg-white/10 dark:bg-black/10 text-white dark:text-black shadow-sm' : 'text-white/40 dark:text-black/40'}`}
              >
                Login
              </button>
              <button 
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${!isLogin ? 'bg-white/10 dark:bg-black/10 text-white dark:text-black shadow-sm' : 'text-white/40 dark:text-black/40'}`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 dark:text-black/60 ml-1">Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 dark:text-black/30" />
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="w-full bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 rounded-xl py-3 pl-10 pr-4 text-white dark:text-black focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60 dark:text-black/60 ml-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 dark:text-black/30" />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email"
                      className="w-full bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 rounded-xl py-3 pl-10 pr-4 text-white dark:text-black focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 dark:text-black/60 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 dark:text-black/30" />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 rounded-xl py-3 pl-10 pr-4 text-white dark:text-black focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold transition-all transform active:scale-95 shadow-lg shadow-indigo-500/20 mt-4"
              >
                {isLogin ? 'Login to Account' : 'Create Account'}
              </button>
            </form>
          </div>
        </section>

        <section className="pt-8 border-t border-white/10 dark:border-black/10">
          <button className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-medium">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </section>
      </div>
    </div>
  );
};
