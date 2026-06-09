import React, { useContext, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

const NavbarOwner = () => {
  const { user, notifications, markNotificationsRead, clearNotifications } = useContext(AppContext);
  const location = useLocation();
  const [showNotif, setShowNotif] = useState(false);

  // Determine page title based on path
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/owner':
        return 'Dashboard Overview';
      case '/owner/add-car':
        return 'List a New Car';
      case '/owner/manage-cars':
        return 'Manage Listings';
      case '/owner/manage-bookings':
        return 'Customer Bookings';
      default:
        return 'Owner Panel';
    }
  };

  // Filter owner notifications
  const ownerNotifs = notifications.filter(n => n.role === 'owner');
  const unreadCount = ownerNotifs.filter(n => !n.read).length;

  const handleToggleNotif = () => {
    setShowNotif(!showNotif);
    if (!showNotif && unreadCount > 0) {
      markNotificationsRead('owner');
    }
  };

  return (
    <header className="h-20 bg-white border-b border-gray-150 px-8 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">{getPageTitle()}</h1>
        <p className="text-xs text-gray-400 mt-0.5">Welcome back to your administration dashboard</p>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={handleToggleNotif}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-800 relative cursor-pointer focus:outline-none"
          >
            <svg className="w-5.5 h-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification popover */}
          {showNotif && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <span className="font-bold text-gray-800 text-sm">Owner Notifications</span>
                {ownerNotifs.length > 0 && (
                  <button 
                    onClick={() => clearNotifications('owner')}
                    className="text-xxs font-semibold text-red-500 hover:underline cursor-pointer"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-gray-50">
                {ownerNotifs.length > 0 ? (
                  ownerNotifs.map((notif) => (
                    <div key={notif.id} className={`p-4 transition-colors ${!notif.read ? 'bg-blue-50/20' : ''}`}>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold text-gray-800 leading-tight">{notif.title}</p>
                        {!notif.read && <span className="w-1.5 h-1.5 bg-blue-600 rounded-full shrink-0 mt-1"></span>}
                      </div>
                      <p className="text-xxs text-gray-500 mt-1 leading-normal">{notif.description}</p>
                      <span className="text-[9px] text-gray-400 block mt-2">
                        {new Date(notif.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-gray-400">
                    <p className="text-xs font-medium">No alerts listed</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Details */}
        {user && (
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800 leading-none">{user.name}</p>
              <p className="text-xs text-gray-400 mt-1 capitalize">{user.role}</p>
            </div>
            <img 
              src={user.image} 
              alt={user.name} 
              className="w-10 h-10 rounded-full object-cover border border-gray-150" 
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default NavbarOwner;