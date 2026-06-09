import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import assets, { cityList } from '../assets/assets.js';

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    let url = '/cars';
    const params = [];
    if (pickupLocation) params.push(`location=${encodeURIComponent(pickupLocation)}`);
    if (pickupDate) params.push(`pickup=${pickupDate}`);
    if (returnDate) params.push(`return=${returnDate}`);
    
    if (params.length > 0) {
      url += `?${params.join('&')}`;
    }
    navigate(url);
    scrollTo(0, 0);
  };

  return (
    <div className='min-h-[90vh] relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50/30 flex flex-col justify-center select-none'>
      
      {/* Blurred Glowing Gradient Blobs */}
      <div className='absolute top-12 right-[-10%] w-[500px] h-[500px] bg-blue-300/10 rounded-full blur-3xl pointer-events-none'></div>
      <div className='absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-300/10 rounded-full blur-3xl pointer-events-none'></div>

      {/* Grid Pattern */}
      <div className='absolute inset-0 opacity-[0.015] pointer-events-none'>
        <svg className='w-full h-full' xmlns='http://www.w3.org/2000/svg'>
          <defs>
            <pattern id='dots' width='30' height='30' patternUnits='userSpaceOnUse'>
              <circle cx='15' cy='15' r='1' fill='#000000' />
            </pattern>
          </defs>
          <rect width='100%' height='100%' fill='url(#dots)' />
        </svg>
      </div>

      {/* Hero Body Grid */}
      <div className='relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32 py-12 lg:py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center'>
        
        {/* Left Side: Content & Search */}
        <div className={`lg:col-span-7 space-y-6 text-left transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
        }`}>
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-primary rounded-full animate-ping"></span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
              Premium Fleet Experiences
            </span>
          </div>

          {/* Heading */}
          <h1 className='text-4xl md:text-5xl xl:text-6xl font-extrabold text-gray-950 leading-[1.15] font-sans'>
            Rent Your Dream Car In{' '}
            <span className='bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent'>
              Easy Steps
            </span>
          </h1>

          <p className='text-gray-500 text-sm md:text-base max-w-xl leading-relaxed'>
            Experience unparalleled luxury, performance, and comfort. Access our curated fleet of top-tier vehicles and drive away with absolute peace of mind.
          </p>

          {/* Glassmorphic Search Form */}
          <form 
            onSubmit={handleSearchSubmit} 
            className="bg-white/80 border border-white/30 backdrop-blur-md rounded-2xl shadow-2xl p-6 max-w-xl w-full space-y-4"
          >
            {/* Location */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pickup Location</label>
              <select
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="w-full bg-gray-50 border border-gray-150 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-primary transition-all font-medium"
              >
                <option value="">Choose a city...</option>
                {cityList.map(city => <option key={city} value={city}>{city}</option>)}
              </select>
            </div>

            {/* Dates Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pickup Date</label>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-gray-50 border border-gray-150 rounded-xl px-4 py-2.5 text-xs text-gray-800 outline-none focus:border-primary transition-all font-medium"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Return Date</label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  min={pickupDate || new Date().toISOString().split('T')[0]}
                  className="w-full bg-gray-50 border border-gray-150 rounded-xl px-4 py-2.5 text-xs text-gray-800 outline-none focus:border-primary transition-all font-medium"
                />
              </div>
            </div>

            {/* Search Button */}
            <button 
              type="submit"
              className="w-full bg-primary hover:bg-primary-dull text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-primary/20 transform hover:scale-[1.01] cursor-pointer flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search Available Cars
            </button>
          </form>
        </div>

        {/* Right Side: Car Display & Floating Badges */}
        <div className={`lg:col-span-5 relative flex items-center justify-center transition-all duration-1000 delay-300 ${
          isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'
        }`}>
          {/* Circular Glowing Aura */}
          <div className="absolute w-[280px] h-[280px] md:w-[350px] md:h-[350px] bg-gradient-to-tr from-primary/10 to-indigo-500/10 rounded-full blur-3xl"></div>

          {/* Car Image with float animation */}
          <div className="relative animate-float">
            <img 
              src={assets.main_car} 
              alt="Premium Car" 
              className="w-full max-w-[440px] drop-shadow-2xl hover:scale-105 transition-transform duration-500" 
            />
          </div>

          {/* Floating Badge 1 */}
          <div className="absolute top-4 left-0 md:-left-8 bg-white border border-gray-100 rounded-2xl p-3 shadow-xl flex items-center gap-2.5 animate-bounce-slow">
            <div className="w-8 h-8 rounded-full bg-blue-50 text-primary flex items-center justify-center shrink-0">
              <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold text-gray-800 leading-tight">Instant Confirmation</p>
              <p className="text-[8px] text-gray-400 mt-0.5">No credit checks required</p>
            </div>
          </div>

          {/* Floating Badge 2 */}
          <div className="absolute bottom-6 right-0 md:-right-4 bg-white border border-gray-100 rounded-2xl p-3 shadow-xl flex items-center gap-2.5 animate-float-delayed">
            <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
              <svg className="w-4.5 h-4.5 fill-amber-500 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold text-gray-800 leading-none">4.9 Star Rating</p>
              <p className="text-[8px] text-gray-400 mt-1">2,400+ renter reviews</p>
            </div>
          </div>
        </div>

      </div>

      {/* Modernized Trust Indicators Bottom Bar */}
      <div className={`border-t border-gray-150 py-8 bg-white/50 backdrop-blur-sm transition-all duration-1000 delay-500 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-around gap-8 text-gray-650">
          {[
            { title: 'Premium Fleet', desc: 'Over 120+ luxury makes', color: 'bg-blue-50 text-primary' },
            { title: 'Instant Booking', desc: 'Reserve online in 60s', color: 'bg-green-50 text-green-600' },
            { title: 'Full Insurance', desc: 'Comprehensive coverage', color: 'bg-purple-50 text-purple-600' }
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3.5">
              <div className={`w-9 h-9 ${item.color} rounded-xl flex items-center justify-center font-bold text-sm shrink-0`}>
                0{index + 1}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-gray-900 leading-tight">{item.title}</p>
                <p className="text-[10px] text-gray-400 mt-0.5 font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Hero;