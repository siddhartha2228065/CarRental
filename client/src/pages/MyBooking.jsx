import React, { useContext } from 'react'
import assets from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { Link } from 'react-router-dom'

const MyBooking = () => {
  const { bookings, user, updateBookingStatus, setShowLogin } = useContext(AppContext)
  const currency = import.meta.env.VITE_CURRENCY

  // Filter bookings belonging to current user
  const userBookings = user ? bookings.filter(b => String(b.user) === String(user._id)) : [];

  const handleCancelBooking = (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      updateBookingStatus(bookingId, 'cancelled');
    }
  }

  if (!user) {
    return (
      <div className='min-h-[70vh] flex flex-col items-center justify-center text-center px-4'>
        <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h2 className='text-2xl font-bold text-gray-800'>Access Your Bookings</h2>
        <p className='text-gray-500 mt-2 max-w-sm'>Please log in to your account to review, track, and manage your rental bookings.</p>
        <button 
          onClick={() => setShowLogin(true)}
          className="mt-6 px-8 py-3 bg-primary hover:bg-primary-dull transition-colors text-white font-semibold rounded-xl shadow-md cursor-pointer"
        >
          Log In Now
        </button>
      </div>
    )
  }

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-12 text-sm max-w-7xl mx-auto pb-20'>
      <div className="border-b border-gray-150 pb-6 mb-8">
        <h1 className='text-3xl font-bold text-gray-900'>My Bookings</h1>
        <p className='text-gray-500 mt-1.5'>Review, track status, or cancel your rental reservations.</p>
      </div>

      {userBookings.length > 0 ? (
        <div className='space-y-6'>
          {userBookings.map((booking, index) => (
            <div
              key={booking._id}
              className='grid grid-cols-1 md:grid-cols-4 gap-6 p-6 bg-white border border-borderColor/55 rounded-xl shadow-sm hover:shadow-md transition-shadow'
            >
              {/* Car Image & Info */}
              <div className='md:col-span-1'>
                <div className='rounded-lg overflow-hidden border border-gray-100 aspect-video'>
                  <img src={booking.car.image} alt={booking.car.brand} className='w-full h-full object-cover' />
                </div>
                <p className='text-lg font-semibold mt-3 text-gray-800 leading-tight'>
                  {booking.car.brand} {booking.car.model}
                </p>
                <p className='text-gray-500 text-xs mt-1 capitalize'>
                  {booking.car.year} • {booking.car.category}
                </p>
              </div>

              {/* Booking Details */}
              <div className='md:col-span-2 flex flex-col justify-between space-y-4 md:space-y-0'>
                <div className='flex items-center gap-3 flex-wrap'>
                  <span className='px-3 py-1 bg-gray-100 text-gray-600 rounded-md font-medium text-xs'>
                    Booking #{index + 1}
                  </span>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full capitalize ${
                    booking.status === 'confirmed' ? 'bg-green-50 text-green-700 border border-green-200' :
                    booking.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                    booking.status === 'completed' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                    'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    {booking.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className='flex items-start gap-3'>
                    <svg className="w-4 h-4 text-primary mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className='text-gray-400 text-xs font-semibold uppercase tracking-wider'>Rental Duration</p>
                      <p className="text-gray-700 font-medium mt-0.5">
                        {booking.pickupDate.split('T')[0]} <span className="text-gray-400 px-1">to</span> {booking.returnDate.split('T')[0]}
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start gap-3'>
                    <svg className="w-4 h-4 text-primary mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className='text-gray-400 text-xs font-semibold uppercase tracking-wider'>Location</p>
                      <p className="text-gray-700 font-medium mt-0.5">
                        {booking.car.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price & Actions */}
              <div className='md:col-span-1 flex flex-col justify-between items-end gap-4'>
                <div className='text-right w-full'>
                  <p className='text-gray-400 text-xs font-semibold uppercase tracking-wider'>Total Price</p>
                  <p className='text-2xl font-bold text-primary mt-0.5'>{currency}{booking.price}</p>
                  <p className='text-gray-400 text-xs mt-1'>Booked: {booking.createdAt.split('T')[0]}</p>
                </div>

                {(booking.status === 'pending' || booking.status === 'confirmed') && (
                  <button
                    onClick={() => handleCancelBooking(booking._id)}
                    className="w-full md:w-auto px-4 py-2 text-xs font-semibold border border-red-200 hover:border-red-400 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-12 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 bg-white border border-gray-100 rounded-full flex items-center justify-center mx-auto shadow-sm mb-4">
            <svg className="w-8 h-8 text-gray-450" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-800">No active bookings found</h3>
          <p className="text-gray-500 text-sm mt-2">You haven't reserved any vehicles yet. Explore our premium fleet to get started.</p>
          <Link
            to="/cars"
            className="mt-6 inline-block px-6 py-2.5 bg-primary hover:bg-primary-dull text-white text-sm font-semibold rounded-xl transition-colors shadow shadow-primary/20 cursor-pointer"
          >
            Browse Cars
          </Link>
        </div>
      )}
    </div>
  )
}

export default MyBooking
