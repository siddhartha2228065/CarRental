import React, { useState, useContext, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Title from '../component/Title'
import { assets } from '../assets/assets'
import CarCard from '../component/CarCard'
import { AppContext } from '../context/AppContext'
import InteractiveMap from '../component/InteractiveMap'

const Cars = () => {
  const { cars } = useContext(AppContext)
  const [searchParams] = useSearchParams()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  
  // Load initial location filter from query parameters (from Hero search widget)
  const [selectedLocation, setSelectedLocation] = useState('All')
  const [showFilters, setShowFilters] = useState(false)
  const [showMap, setShowMap] = useState(false)
  const [sortBy, setSortBy] = useState('featured')
  
  const maxAvailablePrice = cars.length > 0 ? Math.max(...cars.map(c => c.pricePerDay)) : 6000;
  const [priceRange, setPriceRange] = useState(maxAvailablePrice)

  useEffect(() => {
    const locParam = searchParams.get('location');
    if (locParam) {
      setSelectedLocation(locParam);
      setShowFilters(true); // Open filters automatically if searching
      setShowMap(true); // Show map for visual context
    }
  }, [searchParams]);

  // Extract unique categories and locations
  const categories = ['All', ...new Set(cars.map(car => car.category))];
  const locations = ['All', ...new Set(cars.map(car => car.location))];

  // Dynamic filtering & sorting
  const filteredAndSortedCars = cars
    .filter(car => {
      const matchesSearch = 
        car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (car.description && car.description.toLowerCase().includes(searchQuery.toLowerCase()));
        
      const matchesCategory = selectedCategory === 'All' || car.category === selectedCategory;
      const matchesLocation = selectedLocation === 'All' || car.location === selectedLocation;
      const matchesPrice = car.pricePerDay <= priceRange;
      
      return matchesSearch && matchesCategory && matchesLocation && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePerDay - b.pricePerDay;
      if (sortBy === 'price-desc') return b.pricePerDay - a.pricePerDay;
      if (sortBy === 'year-desc') return b.year - a.year;
      return 0;
    });

  return (
    <div className="min-h-screen pb-16 select-none font-sans">
      {/* Header section with search */}
      <div className='flex flex-col items-center py-16 bg-light border-b border-borderColor/40 max-md:px-4'>
        <Title 
          title='Available Vehicles' 
          subTitle='Browse our selection of premium vehicles available for your next adventure'
        />

        <div className="mt-8 w-full max-w-[640px] px-4 space-y-4">
          <div className='flex items-center py-2 px-4 bg-white border border-borderColor/50 w-full h-13 rounded-full shadow-sm focus-within:shadow-md focus-within:border-primary transition-all'> 
            <img src={assets.search_icon} alt="Search" className='w-5 h-5 mr-3 opacity-60'/>
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} 
              type="text" 
              placeholder='Search by brand, model, location...' 
              className='w-full h-full outline-none text-gray-700 bg-transparent text-sm' 
            />

            {/* Map Toggle Button */}
            <button 
              onClick={() => setShowMap(!showMap)}
              className={`flex items-center justify-center p-2 rounded-full transition-all cursor-pointer mr-1.5 focus:outline-none ${
                showMap ? 'bg-blue-50 text-primary border border-blue-200' : 'hover:bg-gray-150 text-gray-400 border border-transparent'
              }`}
              title="Toggle Interactive Map"
              type="button"
            >
              <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </button>

            {/* Filter Toggle Button */}
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center justify-center p-2 rounded-full transition-all cursor-pointer focus:outline-none ${
                showFilters ? 'bg-blue-50 text-primary border border-blue-200' : 'hover:bg-gray-150 text-gray-400 border border-transparent'
              }`}
              title="Toggle detailed filters"
              type="button"
            >
              <img src={assets.filter_icon} alt="Filter" className={`w-4.5 h-4.5 transition-transform ${showFilters ? 'rotate-90' : ''}`}/>
            </button>
          </div>

          {/* Expandable Advanced Filters */}
          {showFilters && (
            <div className="bg-white border border-borderColor/40 rounded-2xl p-5 shadow-lg space-y-4 animate-slideDown">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Location</label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full bg-gray-50 border border-borderColor/40 rounded-xl px-3 py-2.5 text-sm outline-none text-gray-700 focus:border-primary transition-all font-medium"
                  >
                    {locations.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-gray-50 border border-borderColor/40 rounded-xl px-3 py-2.5 text-sm outline-none text-gray-700 focus:border-primary transition-all font-medium"
                  >
                    <option value="featured">Featured Listings</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="year-desc">Year: Newest First</option>
                  </select>
                </div>
              </div>

              {/* Price Range Slider */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Max Price Per Day</label>
                  <span className="text-sm font-bold text-primary">₹{priceRange.toLocaleString()} / day</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max={maxAvailablePrice}
                  step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>₹500</span>
                  <span>₹{maxAvailablePrice.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setSelectedLocation('All');
                    setSortBy('featured');
                    setPriceRange(maxAvailablePrice);
                  }}
                  className="px-5 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-150 text-gray-500 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Map Section */}
      {showMap && (
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-5xl mx-auto mt-8">
          <InteractiveMap 
            onSelectLocation={setSelectedLocation} 
            selectedLocation={selectedLocation} 
          />
        </div>
      )}

      {/* Category Quick Pills */}
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto mt-8 flex flex-wrap gap-2 items-center justify-center">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-primary border-primary text-white shadow-md shadow-primary/25'
                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cars Grid */}
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-8'>
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-gray-500 mb-6">
          <p>Showing <span className="font-semibold text-gray-800">{filteredAndSortedCars.length}</span> of {cars.length} vehicles</p>
          {(selectedCategory !== 'All' || selectedLocation !== 'All' || searchQuery || sortBy !== 'featured' || priceRange !== maxAvailablePrice) && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedLocation('All');
                setSortBy('featured');
                setPriceRange(maxAvailablePrice);
              }}
              className="text-primary hover:underline font-semibold cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredAndSortedCars.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto'>
            {filteredAndSortedCars.map((car) => (
              <div key={car._id} className="animate-fadeIn">
                <CarCard car={car} />
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-md mx-auto text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">No vehicles match your search</h3>
            <p className="text-gray-500 mt-2 text-sm">Try widening your search terms, raising your maximum price filter, or resetting filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cars
