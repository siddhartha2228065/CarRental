import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';

const ManageCars = () => {
  const { cars, deleteCar, toggleCarAvailability, user } = useContext(AppContext);
  const currency = import.meta.env.VITE_CURRENCY;

  // Filter cars owned by this owner
  const ownerCars = cars.filter(c => String(c.owner) === String(user?._id));

  const handleDelete = (carId) => {
    if (window.confirm("Are you sure you want to permanently delete this listing? All associated bookings will be marked as cancelled.")) {
      deleteCar(carId);
    }
  };

  return (
    <div className="space-y-6 pb-12 select-none animate-fadeIn">
      {/* Title Header with action button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 font-sans">Listed Cars</h2>
          <p className="text-xs text-gray-400 mt-0.5">Edit availability or remove your vehicle listings</p>
        </div>
        <Link
          to="/owner/add-car"
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-semibold shadow hover:shadow-md cursor-pointer transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          List a Vehicle
        </Link>
      </div>

      {ownerCars.length > 0 ? (
        <div className="bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 text-xs font-semibold uppercase">
                  <th className="p-4 pl-6">Car Specs</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Price Per Day</th>
                  <th className="p-4">Availability</th>
                  <th className="p-4 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {ownerCars.map((car) => (
                  <tr key={car._id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="p-4 pl-6 flex items-center gap-3">
                      <img 
                        src={car.image} 
                        alt="" 
                        className="w-16 h-10 rounded-lg object-cover border border-gray-100 shrink-0" 
                      />
                      <div>
                        <p className="font-semibold text-gray-800 leading-none">{car.brand} {car.model}</p>
                        <p className="text-xxs text-gray-400 mt-1.5 capitalize">{car.category} • {car.year}</p>
                      </div>
                    </td>
                    <td className="p-4 text-gray-650 font-medium">{car.location}</td>
                    <td className="p-4 text-gray-900 font-bold">{currency}{car.pricePerDay}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2.5">
                        {/* Toggle Switch */}
                        <button
                          type="button"
                          onClick={() => toggleCarAvailability(car._id)}
                          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                            car.isAvailable ? 'bg-primary' : 'bg-gray-200'
                          }`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ${
                              car.isAvailable ? 'translate-x-4' : 'translate-x-0'
                            }`}
                          />
                        </button>
                        <span className={`text-xs font-semibold capitalize ${
                          car.isAvailable ? 'text-green-600' : 'text-gray-400'
                        }`}>
                          {car.isAvailable ? 'available' : 'disabled'}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 text-right pr-6">
                      <button
                        onClick={() => handleDelete(car._id)}
                        className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete vehicle listing"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <h3 className="text-lg font-bold text-gray-800">You haven't listed any cars yet</h3>
          <p className="text-gray-550 text-sm mt-1.5 max-w-sm mx-auto">Publish your high-end vehicle now to start receiving booking requests and earning rental income.</p>
          <Link
            to="/owner/add-car"
            className="mt-6 inline-block px-6 py-2.5 bg-primary hover:bg-primary-dull text-white text-xs font-semibold rounded-xl shadow-md cursor-pointer transition-colors"
          >
            Create Your First Listing
          </Link>
        </div>
      )}
    </div>
  );
};

export default ManageCars;