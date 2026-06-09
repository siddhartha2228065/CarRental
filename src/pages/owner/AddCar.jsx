import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { cityList } from '../../assets/assets';

const AddCar = () => {
  const { addCar } = useContext(AppContext);
  const navigate = useNavigate();

  // Form Fields State
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [category, setCategory] = useState('Sedan');
  const [seatingCapacity, setSeatingCapacity] = useState(5);
  const [fuelType, setFuelType] = useState('Petrol');
  const [transmission, setTransmission] = useState('Automatic');
  const [pricePerDay, setPricePerDay] = useState('');
  const [location, setLocation] = useState('Varanasi');
  const [description, setDescription] = useState('');
  
  // Image Upload States
  const [imageUrl, setImageUrl] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Preset Premium Images to choose from (useful fallback)
  const presetCarImages = [
    { name: 'Red sports car', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600' },
    { name: 'Sleek black sedan', url: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&q=80&w=600' },
    { name: 'Luxury silver SUV', url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600' }
  ];

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setPreviewUrl(localUrl);
      setImageUrl(localUrl);
    }
  };

  const handlePresetSelect = (url) => {
    setPreviewUrl(url);
    setImageUrl(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!brand || !model || !pricePerDay || !description) {
      alert("Please fill in all mandatory fields.");
      return;
    }

    const finalImage = imageUrl || 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&q=80&w=600';

    const newCar = {
      brand,
      model,
      year: parseInt(year),
      category,
      seating_capacity: parseInt(seatingCapacity),
      fuel_type: fuelType,
      transmission,
      pricePerDay: parseFloat(pricePerDay),
      location,
      description,
      image: finalImage
    };

    addCar(newCar);
    setIsSuccess(true);

    setTimeout(() => {
      navigate('/owner/manage-cars');
      scrollTo(0, 0);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16 animate-fadeIn">
      {isSuccess && (
        <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-3 animate-pulse">
          <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <div>
            <p className="font-semibold">Listing Published Successfully!</p>
            <p className="text-sm opacity-90">Your vehicle is now live. Redirecting to listings manager...</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white border border-gray-150 rounded-2xl shadow-sm divide-y divide-gray-100 overflow-hidden">
        {/* Section Header */}
        <div className="p-6 md:p-8">
          <h3 className="text-lg font-bold text-gray-900">Vehicle Specifications</h3>
          <p className="text-xs text-gray-400 mt-0.5">Fill out detailed statistics and upload high resolution photos of the vehicle</p>
        </div>

        {/* Section Body */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Brand & Model */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Make / Brand <span className="text-red-500">*</span></label>
              <input
                type="text"
                placeholder="e.g. Mercedes-Benz"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                required
                className="bg-gray-50/50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 px-4 py-2.5 rounded-xl text-sm outline-none text-gray-800 transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Model Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                placeholder="e.g. C-Class AMG"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                required
                className="bg-gray-50/50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 px-4 py-2.5 rounded-xl text-sm outline-none text-gray-800 transition-all"
              />
            </div>
          </div>

          {/* Pricing, Year, Seating */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Price Per Day (INR) <span className="text-red-500">*</span></label>
              <input
                type="number"
                placeholder="e.g. 3500"
                value={pricePerDay}
                onChange={(e) => setPricePerDay(e.target.value)}
                required
                min="0"
                className="bg-gray-50/50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 px-4 py-2.5 rounded-xl text-sm outline-none text-gray-800 transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Manufacturing Year</label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
                min="1990"
                max={new Date().getFullYear() + 1}
                className="bg-gray-50/50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 px-4 py-2.5 rounded-xl text-sm outline-none text-gray-800 transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Seating Capacity</label>
              <select
                value={seatingCapacity}
                onChange={(e) => setSeatingCapacity(e.target.value)}
                className="bg-gray-50/50 border border-gray-200 focus:border-primary px-4 py-2.5 rounded-xl text-sm outline-none text-gray-800 transition-all"
              >
                <option value="2">2 Seats</option>
                <option value="4">4 Seats</option>
                <option value="5">5 Seats</option>
                <option value="7">7 Seats</option>
                <option value="8">8+ Seats</option>
              </select>
            </div>
          </div>

          {/* Category, Fuel, Transmission */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Vehicle Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-gray-50/50 border border-gray-200 focus:border-primary px-4 py-2.5 rounded-xl text-sm outline-none text-gray-800 transition-all"
              >
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Luxury Sedan">Luxury Sedan</option>
                <option value="Sports Car">Sports Car</option>
                <option value="Muscle Car">Muscle Car</option>
                <option value="Hatchback">Hatchback</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Fuel Type</label>
              <select
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="bg-gray-50/50 border border-gray-200 focus:border-primary px-4 py-2.5 rounded-xl text-sm outline-none text-gray-800 transition-all"
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Transmission</label>
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="bg-gray-50/50 border border-gray-200 focus:border-primary px-4 py-2.5 rounded-xl text-sm outline-none text-gray-800 transition-all"
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
                <option value="Semi-Automatic">Semi-Automatic</option>
              </select>
            </div>
          </div>

          {/* Location / City */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600">Base Location (City) <span className="text-red-500">*</span></label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-gray-50/50 border border-gray-200 focus:border-primary px-4 py-2.5 rounded-xl text-sm outline-none text-gray-800 transition-all"
            >
              {cityList.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600">Listing Description <span className="text-red-500">*</span></label>
            <textarea
              placeholder="Provide a detailed description of the car's state, performance, features, and guidelines for renters."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows="4"
              className="bg-gray-50/50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 px-4 py-3 rounded-xl text-sm outline-none text-gray-800 transition-all resize-y"
            ></textarea>
          </div>

          {/* Image Upload section */}
          <div className="space-y-4 pt-4 border-t border-gray-50">
            <h4 className="text-sm font-bold text-gray-800">Media Attachments</h4>
            
            {/* File Upload and Input url */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              <div className="md:col-span-2 space-y-4">
                {/* Drag drop mock box */}
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center bg-gray-50/50 hover:bg-gray-50 transition-colors relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <svg className="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-xs font-semibold text-gray-700">Click to upload vehicle photo</p>
                  <p className="text-xxs text-gray-400 mt-1">Supports PNG, JPG, JPEG up to 5MB</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 h-px bg-gray-150"></div>
                  <span className="text-xxs text-gray-400 font-semibold uppercase tracking-wider">Or Use A Preset Image</span>
                  <div className="flex-1 h-px bg-gray-150"></div>
                </div>

                {/* presets */}
                <div className="flex gap-3">
                  {presetCarImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handlePresetSelect(img.url)}
                      className="flex-1 text-xxs font-semibold border border-gray-200 hover:border-primary p-2 rounded-xl bg-white hover:bg-blue-50/30 text-gray-600 hover:text-primary transition-colors cursor-pointer"
                    >
                      Preset {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview Box */}
              <div className="md:col-span-1 border border-gray-150 rounded-2xl p-4 flex flex-col items-center justify-center bg-gray-50 h-full min-h-[160px]">
                {previewUrl ? (
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-gray-200">
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => { setPreviewUrl(''); setImageUrl(''); }}
                      className="absolute top-1 right-1 bg-red-650 text-white p-1 rounded-full cursor-pointer hover:bg-red-700"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <div className="text-center text-gray-400 py-6">
                    <p className="text-xs font-semibold">Image Preview</p>
                    <p className="text-xxs mt-0.5">Upload or pick a preset image</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Form Footer */}
        <div className="p-6 md:p-8 bg-gray-50/50 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/owner/manage-cars')}
            className="px-6 py-2.5 border border-gray-200 hover:border-gray-300 text-gray-600 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-primary/10 hover:shadow-lg transform hover:scale-[1.01] cursor-pointer"
          >
            Publish Listing
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCar;