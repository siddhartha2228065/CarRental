import React, { useContext, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../../component/owner/Sidebar';
import NavbarOwner from '../../component/owner/NavbarOwner';
import { AppContext } from '../../context/AppContext';

const Layout = () => {
  const { user, setShowLogin } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    // If not logged in or not an owner, prompt login and redirect
    if (!user || user.role !== 'owner') {
      alert("Access Denied. Owner credentials required.");
      setShowLogin(true);
      navigate('/');
    }
  }, [user, navigate, setShowLogin]);

  if (!user || user.role !== 'owner') {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gray-50 text-gray-500 font-medium">
        Loading admin console...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 flex">
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header navigation */}
        <NavbarOwner />

        {/* Dashboard Pages */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;