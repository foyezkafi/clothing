import React, { useState } from 'react';
import { X, User, Lock, Mail, ArrowRight, Check } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-white border border-zinc-200 rounded-2xl shadow-2xl text-black overflow-hidden p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-black text-white font-black text-lg rounded flex items-center justify-center">
              Z
            </div>
            <span className="font-extrabold text-xl tracking-widest text-black uppercase">
              ZEN ACCOUNT
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-500 hover:text-black rounded-full hover:bg-zinc-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto">
              <Check size={28} />
            </div>
            <h3 className="text-xl font-bold text-black">
              {isSignUp ? 'Account Created Successfully!' : 'Welcome Back!'}
            </h3>
            <p className="text-xs text-zinc-500">Redirecting to your ZEN profile...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-center">
              <h2 className="text-xl font-extrabold text-black">
                {isSignUp ? 'CREATE YOUR ZEN ACCOUNT' : 'SIGN IN TO YOUR ACCOUNT'}
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                {isSignUp
                  ? 'Join to track orders, save wishlists & receive insider offers.'
                  : 'Access your saved orders and personalized shopping settings.'}
              </p>
            </div>

            {isSignUp && (
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-white border border-zinc-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black"
                  />
                  <User size={16} className="absolute left-3.5 top-3 text-zinc-400" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-white border border-zinc-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black"
                />
                <Mail size={16} className="absolute left-3.5 top-3 text-zinc-400" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-zinc-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black"
                />
                <Lock size={16} className="absolute left-3.5 top-3 text-zinc-400" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white font-extrabold text-xs py-3.5 rounded-xl uppercase tracking-wider hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
            >
              <span>{isSignUp ? 'CREATE ACCOUNT' : 'SIGN IN'}</span>
              <ArrowRight size={16} />
            </button>

            <div className="text-center pt-2 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-xs text-zinc-600 hover:text-black underline font-medium"
              >
                {isSignUp
                  ? 'Already have an account? Sign in'
                  : "Don't have an account? Sign up"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
