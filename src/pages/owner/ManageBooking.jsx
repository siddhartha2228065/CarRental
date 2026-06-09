import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';

const ManageBooking = () => {
  const { bookings, user, updateBookingStatus } = useContext(AppContext);
  const currency = import.meta.env.VITE_CURRENCY;
  const [filterStatus, setFilterStatus] = useState('All');

  // Filter bookings belonging to this owner
  const ownerBookings = bookings.filter(b => String(b.owner) === String(user?._id));

  // Further filter by view tab
  const filteredBookings = ownerBookings.filter(b => {
    if (filterStatus === 'All') return true;
    return b.status === filterStatus.toLowerCase();
  });

  const handleApprove = (bookingId) => {
    updateBookingStatus(bookingId, 'confirmed');
  };

  const handleCancel = (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      updateBookingStatus(bookingId, 'cancelled');
    }
  };

  const handleComplete = (bookingId) => {
    updateBookingStatus(bookingId, 'completed');
  };

  const filterTabs = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'];

  return (
    <div className="space-y-6 pb-12 select-none animate-fadeIn">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">Rental Ledger</h2>
        <p className="text-xs text-gray-400 mt-0.5">Approve, complete, or reject car reservation bookings</p>
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-gray-150 gap-4 overflow-x-auto pb-px">
        {filterTabs.map((tab) => {
          const count = tab === 'All' 
            ? ownerBookings.length 
            : ownerBookings.filter(b => b.status === tab.toLowerCase()).length;
          
          return (
            <button
              key={tab}
              onClick={() => setFilterStatus(tab)}
              className={`pb-3 text-xs font-semibold px-2 border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                filterStatus === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                filterStatus === tab 
                  ? 'bg-blue-50 text-primary' 
                  : 'bg-gray-100 text-gray-500'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filteredBookings.length > 0 ? (
        <div className="bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 text-xs font-semibold uppercase">
                  <th className="p-4 pl-6">Car Reserved</th>
                  <th className="p-4">Tenant Code</th>
                  <th className="p-4">Schedule Dates</th>
                  <th className="p-4">Total Price</th>
                  <th className="p-4">Booking Status</th>
                  <th className="p-4 text-right pr-6">Action Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredBookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="p-4 pl-6 flex items-center gap-3">
                      <img 
                        src={booking.car.image} 
                        alt="" 
                        className="w-12 h-8 rounded object-cover border border-gray-100 shrink-0" 
                      />
                      <div>
                        <p className="font-semibold text-gray-800 leading-none">{booking.car.brand} {booking.car.model}</p>
                        <p className="text-xxs text-gray-400 mt-1 capitalize">{booking.car.category}</p>
                      </div>
                    </td>
                    <td className="p-4 text-gray-600 font-mono text-xs">
                      {booking.user.substring(0, 10)}...
                    </td>
                    <td className="p-4 text-gray-650 text-xs font-medium">
                      {booking.pickupDate.split('T')[0]} <span className="text-gray-300">to</span> {booking.returnDate.split('T')[0]}
                    </td>
                    <td className="p-4 text-primary font-bold">{currency}{booking.price}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 text-xxs font-bold rounded-full capitalize ${
                        booking.status === 'confirmed' ? 'bg-green-50 text-green-700 border border-green-200' :
                        booking.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                        booking.status === 'completed' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                        'bg-red-50 text-red-700 border border-red-200'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="p-4 text-right pr-6">
                      {booking.status === 'pending' && (
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => handleApprove(booking._id)}
                            className="px-3 py-1.5 bg-green-650 hover:bg-green-700 text-white rounded-lg text-xxs font-bold shadow hover:shadow-md cursor-pointer transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleCancel(booking._id)}
                            className="px-3 py-1.5 bg-red-600 hover:bg-red-750 text-white rounded-lg text-xxs font-bold shadow hover:shadow-md cursor-pointer transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                      {booking.status === 'confirmed' && (
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => handleComplete(booking._id)}
                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xxs font-bold shadow hover:shadow-md cursor-pointer transition-colors"
                          >
                            Complete
                          </button>
                          <button
                            onClick={() => handleCancel(booking._id)}
                            className="px-3 py-1.5 border border-red-200 hover:border-red-400 text-red-650 rounded-lg text-xxs font-bold cursor-pointer transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                      {(booking.status === 'completed' || booking.status === 'cancelled') && (
                        <span className="text-gray-400 text-xs">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-150 rounded-2xl p-16 text-center shadow-sm">
          <svg className="w-14 h-14 text-gray-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          <h3 className="text-lg font-bold text-gray-800">No bookings in this category</h3>
          <p className="text-gray-550 text-sm mt-1.5">Any bookings matching this status filter will show up here.</p>
        </div>
      )}
    </div>
  );
};

export default ManageBooking;