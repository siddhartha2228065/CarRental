import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const InteractiveMap = ({ onSelectLocation, selectedLocation }) => {
  const { cars } = useContext(AppContext);
  const [hoveredCity, setHoveredCity] = useState(null);

  // Cities coordinate mapping for a clean stylized route layout
  const cities = [
    { name: 'Lucknow', x: 120, y: 70, color: '#2563eb' },
    { name: 'Varanasi', x: 200, y: 150, color: '#10b981' },
    { name: 'Sarnath', x: 230, y: 110, color: '#8b5cf6' },
    { name: 'Patna', x: 340, y: 130, color: '#f97316' },
    { name: 'Bhubaneswar', x: 380, y: 260, color: '#ec4899' }
  ];

  // Calculate listing counts for each city
  const cityListingCounts = cities.reduce((acc, city) => {
    acc[city.name] = cars.filter(car => car.location === city.name && car.isAvailable).length;
    return acc;
  }, {});

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative select-none font-sans overflow-hidden">
      {/* Map Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="text-white font-bold text-sm">Interactive Renter Map</h4>
          <p className="text-slate-400 text-xxs mt-0.5">Click on any city hub pin to filter local luxury cars</p>
        </div>
        <div className="flex gap-4 text-xxs text-slate-400 font-semibold uppercase tracking-wider">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary/25 border border-primary animate-ping"></span>
            Active Cities
          </span>
        </div>
      </div>

      {/* SVG Canvas Map */}
      <div className="w-full aspect-[1.8/1] relative bg-slate-950/40 rounded-2xl border border-slate-800/60 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 320" className="w-full h-full">
          {/* Subtle Grid Backdrop */}
          <defs>
            <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#map-grid)" />

          {/* Route Connecting Lines representing highways */}
          <path 
            d="M 120 70 L 200 150 M 200 150 L 230 110 M 230 110 L 340 130 M 340 130 L 380 260 M 200 150 L 380 260" 
            fill="none" 
            stroke="rgba(255, 255, 255, 0.06)" 
            strokeWidth="2.5" 
            strokeDasharray="6 6"
          />

          {/* City Nodes & Pins */}
          {cities.map((city) => {
            const count = cityListingCounts[city.name] || 0;
            const isHovered = hoveredCity === city.name;
            const isSelected = selectedLocation === city.name;

            return (
              <g 
                key={city.name}
                className="cursor-pointer group"
                onClick={() => onSelectLocation(city.name)}
                onMouseEnter={() => setHoveredCity(city.name)}
                onMouseLeave={() => setHoveredCity(null)}
              >
                {/* Ping wave animation for active hubs */}
                {count > 0 && (
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r="12"
                    fill={city.color}
                    opacity="0.15"
                    className="animate-ping"
                    style={{ transformOrigin: `${city.x}px ${city.y}px` }}
                  />
                )}

                {/* Outer Glow Ring */}
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={isSelected ? '10' : '7.5'}
                  fill="transparent"
                  stroke={isSelected ? '#3b82f6' : 'rgba(255, 255, 255, 0.15)'}
                  strokeWidth="2.5"
                  className="transition-all duration-300 group-hover:stroke-white/40"
                />

                {/* Node Center Solid Pin */}
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="4.5"
                  fill={isSelected ? '#3b82f6' : (count > 0 ? city.color : '#475569')}
                  className="transition-all duration-300 group-hover:scale-125"
                  style={{ transformOrigin: `${city.x}px ${city.y}px` }}
                />

                {/* City Name Label */}
                <text
                  x={city.x}
                  y={city.y + 18}
                  textAnchor="middle"
                  className={`text-[8.5px] font-sans font-bold transition-colors select-none ${
                    isSelected ? 'fill-blue-400 font-extrabold' : 'fill-slate-400 group-hover:fill-white'
                  }`}
                >
                  {city.name}
                </text>

                {/* Car Count Badge inside city circle */}
                <g transform={`translate(${city.x + 8}, ${city.y - 12})`}>
                  <rect
                    width="12"
                    height="10"
                    rx="3"
                    fill={isSelected ? '#2563eb' : '#1e293b'}
                    stroke={isSelected ? '#3b82f6' : '#334155'}
                    strokeWidth="1"
                  />
                  <text
                    x="6"
                    y="7.5"
                    textAnchor="middle"
                    className="text-[6.5px] font-bold fill-white"
                  >
                    {count}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Tooltip Overlay */}
        {hoveredCity && (
          <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-700 text-xxs text-white px-3 py-1.5 rounded-xl shadow-lg animate-fadeIn pointer-events-none">
            <span className="font-bold">{hoveredCity} Hub</span>
            <span className="text-slate-400 block mt-0.5">
              {cityListingCounts[hoveredCity] || 0} active listings available
            </span>
          </div>
        )}
      </div>

      {/* Selected Reset Prompt */}
      {selectedLocation !== 'All' && (
        <button
          onClick={() => onSelectLocation('All')}
          className="absolute bottom-10 right-10 bg-slate-800 hover:bg-slate-700 text-[10px] text-blue-400 border border-slate-700 font-bold px-3 py-1.5 rounded-xl cursor-pointer transition-colors"
        >
          Reset Location Filter
        </button>
      )}
    </div>
  );
};

export default InteractiveMap;
