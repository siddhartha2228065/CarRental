import React, { useState, useContext } from "react";
import assets, { menuLinks } from "../assets/assets.js";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showNotif, setShowNotif] = useState(false);

    const { 
        user, 
        logoutUser, 
        setShowLogin, 
        notifications, 
        markNotificationsRead, 
        clearNotifications 
    } = useContext(AppContext);

    const handleLogout = () => {
        logoutUser();
        setShowDropdown(false);
        navigate("/");
    };

    // Filter customer-facing notifications
    const customerNotifs = notifications.filter(n => n.role === 'customer');
    const unreadCount = customerNotifs.filter(n => !n.read).length;

    const handleToggleNotif = () => {
        setShowNotif(!showNotif);
        if (!showNotif && unreadCount > 0) {
            markNotificationsRead('customer');
        }
    };

    return (
        <div
            className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all ${
                location.pathname === "/" && "bg-light"
            }`}
        >
            {/* Logo */}
            <Link to="/" onClick={() => setOpen(false)}>
                <img src={assets.logo} alt="Logo" className="h-8" />
            </Link>

            {/* Menu Links */}
            <div
                className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-borderColor right-0 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-6 transition-all duration-300 z-50 ${
                    location.pathname === "/" ? "bg-light" : "bg-white"
                } ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}
            >
                {menuLinks.map((link, index) => (
                    <Link
                        key={index}
                        to={link.path}
                        onClick={() => setOpen(false)}
                        className={`font-medium transition-colors hover:text-primary ${
                            location.pathname === link.path ? "text-primary" : "text-gray-600"
                        }`}
                    >
                        {link.name}
                    </Link>
                ))}

                {/* Wishlist Link */}
                {user && (
                    <Link
                        to="/wishlist"
                        onClick={() => setOpen(false)}
                        className={`font-medium transition-colors hover:text-primary ${
                            location.pathname === "/wishlist" ? "text-primary" : "text-gray-600"
                        }`}
                    >
                        Wishlist
                    </Link>
                )}

                {/* Dashboard button for owner role */}
                {user && user.role === "owner" && (
                    <button
                        onClick={() => {
                            navigate("/owner");
                            setOpen(false);
                        }}
                        className="font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer text-left sm:text-center"
                    >
                        Dashboard
                    </button>
                )}

                <div className="flex sm:hidden flex-col gap-4 w-full mt-4 border-t border-gray-100 pt-4">
                    {user ? (
                        <>
                            <div className="flex items-center gap-3">
                                <img src={user.image} alt="User" className="w-10 h-10 rounded-full object-cover" />
                                <div>
                                    <p className="font-semibold text-gray-800">{user.name}</p>
                                    <p className="text-xs text-gray-400 capitalize">{user.role}</p>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full text-center px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all font-medium"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => {
                                setShowLogin(true);
                                setOpen(false);
                            }}
                            className="w-full cursor-pointer px-6 py-2.5 bg-primary hover:bg-primary-dull text-center transition-all text-white rounded-lg font-medium shadow-md"
                        >
                            Login
                        </button>
                    )}
                </div>
            </div>

            {/* Right Side Controls (Desktop only) */}
            <div className="hidden sm:flex items-center gap-5">
                {/* Notification Bell (Only if user logged in) */}
                {user && (
                    <div className="relative">
                        <button
                            onClick={handleToggleNotif}
                            className="p-1.5 rounded-full hover:bg-gray-150 transition-colors cursor-pointer relative text-gray-500 hover:text-gray-800 focus:outline-none"
                        >
                            <svg className="w-5.5 h-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                            {unreadCount > 0 && (
                                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {/* Notification Drawer */}
                        {showNotif && (
                            <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">
                                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                                    <span className="font-bold text-gray-800 text-sm">Notifications</span>
                                    {customerNotifs.length > 0 && (
                                        <button 
                                            onClick={() => clearNotifications('customer')}
                                            className="text-xxs font-semibold text-red-500 hover:underline cursor-pointer"
                                        >
                                            Clear all
                                        </button>
                                    )}
                                </div>
                                <div className="max-h-64 overflow-y-auto divide-y divide-gray-50">
                                    {customerNotifs.length > 0 ? (
                                        customerNotifs.map((notif) => (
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
                                            <p className="text-xs font-medium">No notifications yet</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* User Dropdown */}
                {user ? (
                    <div className="relative">
                        <button
                            onClick={() => setShowDropdown(!showDropdown)}
                            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                            className="flex items-center gap-2 cursor-pointer focus:outline-none"
                        >
                            <img
                                src={user.image}
                                alt="User Profile"
                                className="h-9 w-9 rounded-full object-cover border-2 border-primary/20 hover:border-primary transition-all"
                            />
                            <span className="font-medium text-sm text-gray-700 hidden md:inline">{user.name}</span>
                            <span className="text-xs bg-blue-50 text-primary px-2 py-0.5 rounded capitalize font-medium">
                                {user.role}
                            </span>
                        </button>

                        {/* Profile Dropdown */}
                        {showDropdown && (
                            <div className="absolute right-0 mt-3 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                                <div className="px-4 py-2 border-b border-gray-50">
                                    <p className="font-semibold text-gray-800 truncate">{user.name}</p>
                                    <p className="text-xs text-gray-400 truncate">{user.email}</p>
                                </div>
                                {user.role === "owner" && (
                                    <Link
                                        to="/owner"
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                        onClick={() => setShowDropdown(false)}
                                    >
                                        Owner Panel
                                    </Link>
                                )}
                                <Link
                                    to="/wishlist"
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    onClick={() => setShowDropdown(false)}
                                >
                                    Wishlist
                                </Link>
                                <Link
                                    to="/my-bookings"
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    onClick={() => setShowDropdown(false)}
                                >
                                    My Bookings
                                </Link>
                                <hr className="border-gray-100 my-1" />
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium cursor-pointer"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <button
                        onClick={() => setShowLogin(true)}
                        className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg font-medium shadow hover:shadow-md"
                    >
                        Login
                    </button>
                )}

                {/* Mobile Menu Icon */}
                <button
                    className="sm:hidden cursor-pointer p-1.5 hover:bg-gray-100 rounded-lg transition-all"
                    aria-label="menu"
                    onClick={() => setOpen(!open)}
                >
                    <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" className="w-6 h-6" />
                </button>
            </div>

            {/* Mobile menu trigger */}
            <button
                className="sm:hidden p-2 hover:bg-gray-100 rounded transition-all focus:outline-none"
                onClick={() => setOpen(!open)}
            >
                <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" className="w-5 h-5" />
            </button>
        </div>
    );
};

export default Navbar;
