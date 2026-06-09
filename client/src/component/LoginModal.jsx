import React, { useState, useContext } from 'react';
import { assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';

const LoginModal = () => {
  const { showLogin, setShowLogin, loginUser } = useContext(AppContext);
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState('customer'); // customer or owner
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (!showLogin) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) {
      alert("Please fill all required fields");
      return;
    }
    // Simulate login
    loginUser(email, role);
  };

  const handleQuickLogin = (selectedRole) => {
    if (selectedRole === 'owner') {
      setEmail('admin@example.com');
      setPassword('admin123');
      setRole('owner');
      loginUser('admin@example.com', 'owner');
    } else {
      setEmail('customer@example.com');
      setPassword('customer123');
      setRole('customer');
      loginUser('customer@example.com', 'customer');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[1000] p-4 transition-all duration-300 animate-fadeIn">
      {/* Modal Card */}
      <div 
        className="bg-white w-full max-w-[460px] rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col relative animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={() => setShowLogin(false)}
          className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
        >
          <img src={assets.close_icon} alt="Close" className="w-5 h-5 opacity-60 hover:opacity-90" />
        </button>

        {/* Modal Header */}
        <div className="p-6 pb-0 flex flex-col items-center">
          <img src={assets.logo} alt="CarRental" className="h-7 mb-4" />
          <h2 className="text-xl font-bold text-gray-900">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="text-gray-400 text-xs mt-1 text-center">
            {isSignUp ? 'Sign up to start renting luxury cars' : 'Log in to manage your bookings and listings'}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Role Toggle Tabs */}
          <div className="bg-gray-100 p-1 rounded-xl flex">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'customer' 
                  ? 'bg-white text-primary shadow' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => setRole('owner')}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'owner' 
                  ? 'bg-white text-primary shadow' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Car Owner
            </button>
          </div>

          {/* Name Field (Sign Up Only) */}
          {isSignUp && (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-gray-800"
              />
            </div>
          )}

          {/* Email Field */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-600">Email Address</label>
            <input
              type="email"
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-gray-800"
            />
          </div>

          {/* Password Field */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-600">Password</label>
            <div className="relative flex items-center">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl pl-4 pr-11 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-gray-800"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 p-1 hover:bg-gray-150 rounded-full cursor-pointer transition-all"
              >
                <img 
                  src={showPassword ? assets.eye_close_icon : assets.eye_icon} 
                  alt="Show/Hide" 
                  className="w-4.5 h-4.5 opacity-50 hover:opacity-80" 
                />
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-dull text-white py-3 font-semibold rounded-xl transition-all shadow-md shadow-primary/20 transform hover:scale-[1.01] cursor-pointer mt-2 text-sm"
          >
            {isSignUp ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        {/* Separator / OR */}
        <div className="px-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-150"></div>
          <span className="text-gray-400 text-xxs font-bold uppercase tracking-wider">Quick Testing Logins</span>
          <div className="flex-1 h-px bg-gray-150"></div>
        </div>

        {/* Quick Testing Buttons */}
        <div className="p-6 pt-3 flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => handleQuickLogin('customer')}
            className="flex-1 py-2 border border-blue-150 hover:border-blue-300 bg-blue-50/40 text-primary text-xs font-semibold rounded-xl cursor-pointer hover:bg-blue-50 transition-colors"
          >
            Demo Customer
          </button>
          <button
            onClick={() => handleQuickLogin('owner')}
            className="flex-1 py-2 border border-purple-150 hover:border-purple-300 bg-purple-50/40 text-purple-600 text-xs font-semibold rounded-xl cursor-pointer hover:bg-purple-50 transition-colors"
          >
            Demo Owner
          </button>
        </div>

        {/* Modal Footer Toggle */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-500">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary font-semibold hover:underline bg-transparent border-none outline-none cursor-pointer"
            >
              {isSignUp ? 'Log in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
