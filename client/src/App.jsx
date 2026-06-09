import React, { useContext } from 'react';
import Navbar from './component/Navbar';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import Cars from './pages/Cars';
import MyBooking from './pages/MyBooking';
import Footer from './component/Footer';
import Layout from './pages/owner/Layout';
import Dashboard from './pages/owner/Dashboard';
import AddCar from './pages/owner/AddCar';
import ManageCars from './pages/owner/ManageCars';
import ManageBooking from './pages/owner/ManageBooking';
import LoginModal from './component/LoginModal';
import { AppContext } from './context/AppContext';
import Wishlist from './pages/Wishlist';
import ChatWidget from './component/ChatWidget';
import Inbox from './pages/owner/Inbox';

const App = () => {
  const location = useLocation();
  const isOwnerPath = location.pathname.startsWith('/owner');
  const { user, activeChatId, setActiveChatId } = useContext(AppContext);

  return (
    <>
      {/* Navbar for Customer views */}
      {!isOwnerPath && <Navbar />}

      {/* Global Authenticated Login/Signup modal */}
      <LoginModal />

      {/* Global Floating Chat Widget */}
      {activeChatId && !isOwnerPath && (
        <ChatWidget 
          chatId={activeChatId} 
          onClose={() => setActiveChatId(null)} 
        />
      )}

      <Routes>
        {/* Customer Portal */}
        <Route path='/' element={<Home/>} />
        <Route path='/car-details/:id' element={<CarDetails/>} />
        <Route path='/cars' element={<Cars/>} />
        <Route path='/my-bookings' element={<MyBooking/>} />
        <Route path='/wishlist' element={<Wishlist />} />

        {/* Owner Portal (Protected/Role layout) */}
        <Route path='/owner' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-car" element={<AddCar />} />
          <Route path="manage-cars" element={<ManageCars />} />
          <Route path="manage-bookings" element={<ManageBooking />} />
          <Route path="inbox" element={<Inbox />} />
        </Route>
      </Routes>

      {/* Footer for Customer views */}
      {!isOwnerPath && <Footer />} 
    </>
  );
};

export default App;
