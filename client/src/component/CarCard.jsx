import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const CarCard = ({ car }) => {
  const currency = import.meta.env.VITE_CURRENCY 
  const navigate = useNavigate()
  const { wishlist, toggleWishlist, user, setShowLogin } = useContext(AppContext)

  const isFavorited = wishlist.includes(car._id);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (!user) {
      alert("Please login to save cars to your wishlist!");
      setShowLogin(true);
      return;
    }
    toggleWishlist(car._id);
  };

  return (
    <div 
      onClick={() => { navigate(`/car-details/${car._id}`); scrollTo(0,0); }}
      className='group rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-pointer relative bg-white border border-gray-100'
    >
      <div className='relative'>
        <img 
          src={car.image} 
          alt={`${car.brand} ${car.model}`} 
          className='w-full h-48 sm:h-60 object-cover transition-transform duration-500 group-hover:scale-105'
        />

        {/* Favorite Heart Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-4 right-4 w-9 h-9 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105 cursor-pointer z-10 focus:outline-none"
          title={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg 
            className={`w-5 h-5 transition-colors ${isFavorited ? 'text-red-500 fill-red-500' : 'text-gray-400 hover:text-red-500'}`} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
            />
          </svg>
        </button>

        {car.isAvailable ? (
          <p className='absolute top-4 left-4 bg-primary/95 text-white text-xs px-2.5 py-1 rounded-full font-semibold shadow-sm'>
            Available
          </p>
        ) : (
          <p className='absolute top-4 left-4 bg-gray-500/95 text-white text-xs px-2.5 py-1 rounded-full font-semibold shadow-sm'>
            Unavailable
          </p>
        )}

        <div className='absolute bottom-4 right-4 bg-black/75 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg shadow-sm font-sans'>
          <span className='font-bold text-sm'>{currency}{car.pricePerDay}</span>
          <span className='text-xs text-white/80'> / day</span>
        </div>
      </div>

      <div className='p-4 sm:p-5'>
        <div className='flex justify-between items-start mb-2'>
          <div>
            <h3 className='text-base font-bold text-gray-955 group-hover:text-primary transition-colors'>{car.brand} {car.model}</h3>
            <p className='text-gray-400 text-xs mt-0.5 capitalize'>{car.category} • {car.year}</p>
          </div>
        </div>

        <div className='mt-4 grid grid-cols-2 gap-y-2 text-gray-500 border-t border-gray-50 pt-3'>
          <div className='flex items-center text-xs'>
            <svg className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>{car.seating_capacity} Seats</span>
          </div>

          <div className='flex items-center text-xs'>
            <svg className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <span>{car.fuel_type}</span>
          </div>

          <div className='flex items-center text-xs'>
            <svg className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{car.transmission}</span>
          </div>

          <div className='flex items-center text-xs'>
            <svg className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{car.location}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarCard;