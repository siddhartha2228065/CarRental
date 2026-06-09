import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import CarCard from '../component/CarCard';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const { cars, wishlist, user, setShowLogin } = useContext(AppContext);

  // Filter cars in wishlist
  const favoritedCars = cars.filter(car => wishlist.includes(car._id));

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 select-none">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Saved Vehicles</h2>
        <p className="text-gray-500 mt-2 max-w-sm">Please log in to save and review your favorite luxury cars.</p>
        <button
          onClick={() => setShowLogin(true)}
          className="mt-6 px-8 py-3 bg-primary hover:bg-primary-dull transition-colors text-white font-semibold rounded-xl shadow-md cursor-pointer"
        >
          Log In Now
        </button>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-12 max-w-7xl mx-auto pb-20 select-none animate-fadeIn">
      {/* Header */}
      <div className="border-b border-gray-150 pb-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
        <p className="text-gray-500 mt-1.5">Your curated list of saved premium vehicles.</p>
      </div>

      {favoritedCars.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {favoritedCars.map((car) => (
            <div key={car._id} className="animate-fadeIn">
              <CarCard car={car} />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-12 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 bg-white border border-gray-100 rounded-full flex items-center justify-center mx-auto shadow-sm mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-800">Your wishlist is empty</h3>
          <p className="text-gray-500 text-sm mt-2">Browse our catalog and tap the heart icon on any vehicle to save it here.</p>
          <Link
            to="/cars"
            className="mt-6 inline-block px-6 py-2.5 bg-primary hover:bg-primary-dull text-white text-sm font-semibold rounded-xl transition-colors shadow shadow-primary/20 cursor-pointer"
          >
            Explore Cars
          </Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
