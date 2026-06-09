import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { assets, ownerMenuLinks } from '../../assets/assets';

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="w-64 bg-white border-r border-gray-150 flex flex-col h-screen sticky top-0 shrink-0 select-none">
      {/* Brand Logo Header */}
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <Link to="/">
          <img src={assets.logo} alt="CarRental" className="h-8" />
        </Link>
        <span className="text-[10px] uppercase font-bold tracking-widest bg-blue-50 text-primary px-2 py-0.5 rounded">
          Owner
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-1">
        {ownerMenuLinks.map((link) => {
          // A link is active if current path matches EXACTLY (for dashboard /owner) or starts with the path
          const isActive = link.path === '/owner' 
            ? location.pathname === '/owner'
            : location.pathname.startsWith(link.path);

          return (
            <NavLink
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50/70 text-primary shadow-sm'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              {link.name === 'Inbox' ? (
                <svg className={`w-5 h-5 shrink-0 transition-colors ${isActive ? 'text-primary' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ) : (
                <img 
                  src={isActive ? link.coloredIcon : link.icon} 
                  alt={link.name} 
                  className="w-5 h-5 shrink-0" 
                />
              )}
              {link.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-100">
        <Link
          to="/"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-xl transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Customer Site
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;