import React, { useEffect, useState, useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import Loader from '../component/Loader'
import { assets } from '../assets/assets'

const CarDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { cars, addBooking, user, setShowLogin, addReview, createOrGetChat, setActiveChatId } = useContext(AppContext)
  
  const [car, setCar] = useState(null)
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState(false)
  const currency = import.meta.env.VITE_CURRENCY

  // Review Form States
  const [newRating, setNewRating] = useState(5)
  const [newComment, setNewComment] = useState('')

  // Checkout Modal States
  const [showCheckout, setShowCheckout] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [checkoutSuccess, setCheckoutSuccess] = useState(false)
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242')
  const [cardExpiry, setCardExpiry] = useState('12/28')
  const [cardCvc, setCardCvc] = useState('123')
  const [cardName, setCardName] = useState('')

  useEffect(() => {
    if (cars && id) {
      setCar(cars.find(c => String(c._id) === String(id)))
    }
  }, [cars, id])

  // Calculate average rating
  const reviewsList = car?.reviews || [];
  const avgRating = reviewsList.length > 0 
    ? (reviewsList.reduce((sum, r) => sum + r.rating, 0) / reviewsList.length).toFixed(1)
    : '5.0';

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    
    if (!user) {
      alert("Please login first to book a car!");
      setShowLogin(true);
      return;
    }

    if (!pickupDate || !returnDate) {
      alert("Please select both pickup and return dates.");
      return;
    }

    if (new Date(pickupDate) > new Date(returnDate)) {
      alert("Return date must be after or equal to the pickup date.");
      return;
    }

    setCardName(user.name);
    setShowCheckout(true);
  }

  const handleChatClick = () => {
    if (!user) {
      alert("Please login first to chat with the host!");
      setShowLogin(true);
      return;
    }
    const chat = createOrGetChat(car._id);
    if (chat) {
      setActiveChatId(chat.id);
    }
  };

  const handlePay = () => {
    setCheckoutLoading(true);

    // Simulate API request to Stripe
    setTimeout(() => {
      setCheckoutLoading(false);
      setCheckoutSuccess(true);
      
      // Actually add booking to context
      addBooking(car._id, pickupDate, returnDate);
    }, 2000);
  };

  const handleFinishBooking = () => {
    setShowCheckout(false);
    setCheckoutSuccess(false);
    setBookingSuccess(true);
    
    setTimeout(() => {
      navigate('/my-bookings');
      scrollTo(0, 0);
    }, 1000);
  };

  const handlePrintReceipt = () => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    const totalPrice = diffDays * car.pricePerDay;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>CarRental Booking Receipt</title>
          <style>
            body { font-family: 'Inter', sans-serif; color: #333; padding: 40px; line-height: 1.6; }
            .receipt-card { max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; padding: 30px; border-radius: 12px; }
            .header { border-bottom: 2px solid #3b82f6; pb: 20px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; }
            .logo { font-size: 24px; font-weight: bold; color: #2563eb; }
            .details { margin-bottom: 25px; }
            .row { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; }
            .label { color: #64748b; }
            .value { font-weight: 600; }
            .total-box { bg-color: #f8fafc; border-top: 1px solid #e2e8f0; padding-top: 15px; margin-top: 15px; }
            .total-row { display: flex; justify-content: space-between; font-size: 18px; font-weight: bold; color: #2563eb; }
            .footer { text-align: center; font-size: 11px; color: #94a3b8; margin-top: 30px; border-top: 1px dashed #e2e8f0; padding-top: 15px; }
            @media print {
              body { padding: 0; }
              .receipt-card { border: none; }
            }
          </style>
        </head>
        <body>
          <div class="receipt-card">
            <div class="header">
              <div class="logo">CarRental</div>
              <div style="font-size: 12px; color: #64748b;">Invoice ID: CR-${Date.now().toString().substring(6)}</div>
            </div>
            
            <div class="details">
              <h3 style="margin-bottom: 15px; color: #0f172a;">Rental Confirmation</h3>
              <div class="row">
                <span class="label">Vehicle</span>
                <span class="value">${car.brand} ${car.model}</span>
              </div>
              <div class="row">
                <span class="label">Year / Category</span>
                <span class="value">${car.year} • ${car.category}</span>
              </div>
              <div class="row">
                <span class="label">Customer Name</span>
                <span class="value">${user?.name}</span>
              </div>
              <div class="row">
                <span class="label">Pickup Location</span>
                <span class="value">${car.location}</span>
              </div>
              <div class="row">
                <span class="label">Pickup Date</span>
                <span class="value">${pickupDate}</span>
              </div>
              <div class="row">
                <span class="label">Return Date</span>
                <span class="value">${returnDate}</span>
              </div>
              <div class="row">
                <span class="label">Daily Rate</span>
                <span class="value">${currency}${car.pricePerDay}</span>
              </div>
              <div class="row">
                <span class="label">Rental Period</span>
                <span class="value">${diffDays} Days</span>
              </div>
              
              <div class="total-box">
                <div class="total-row">
                  <span>Grand Total</span>
                  <span>${currency}${totalPrice}</span>
                </div>
              </div>
            </div>

            <div class="footer">
              <p>Thank you for choosing CarRental. Drive safely!</p>
              <p>Standard roadside assistance included. Call +91 9999999999 for emergency support.</p>
            </div>
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addReview(car._id, newRating, newComment);
    setNewComment('');
    alert("Thank you for your feedback!");
  };

  if (!car) return <Loader />

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-12 max-w-7xl mx-auto select-none'>
      <button
        onClick={() => navigate(-1)}
        className='flex items-center gap-2 mb-6 text-gray-500 cursor-pointer hover:text-primary transition-colors'
      >
        <img src={assets?.arrow_icon || "/src/assets/arrow_icon.svg"} alt="" className='rotate-180 opacity-65 w-4' />
        Back to all cars
      </button>

      {bookingSuccess && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-3 animate-pulse">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <div>
            <p className="font-semibold">Booking Confirmed!</p>
            <p className="text-sm opacity-90">Redirecting to your bookings ledger...</p>
          </div>
        </div>
      )}

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16'>
        {/* Left section - Car Details */}
        <div className='lg:col-span-2 space-y-8'>
          <div>
            <img src={car.image} alt={`${car.brand} ${car.model}`} className='w-full h-auto max-h-120 object-cover rounded-xl shadow-md' />
          </div>

          <div className='space-y-6'>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className='text-3xl font-bold text-gray-900'>{car.brand} {car.model}</h1>
                <p className='text-gray-500 text-lg capitalize mt-0.5'>{car.category} • Listed in {car.location} • {car.year}</p>
              </div>

              {/* Star Rating Badge */}
              <div className="flex items-center gap-2 bg-blue-50/50 border border-blue-100 px-4 py-2 rounded-xl w-max">
                <svg className="w-5 h-5 text-amber-500 fill-amber-500" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-bold text-gray-800">{avgRating}</span>
                <span className="text-gray-400 text-xs font-medium">({reviewsList.length} reviews)</span>
              </div>
            </div>
            
            <hr className='border-gray-200' />
            
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
              {[
                { label: 'Seating', text: `${car.seating_capacity} Seats` },
                { label: 'Fuel Type', text: car.fuel_type },
                { label: 'Transmission', text: car.transmission },
                { label: 'Location', text: car.location },
              ].map((item, index) => (
                <div key={index} className='flex flex-col items-center bg-gray-50 p-4 rounded-xl border border-gray-100 hover:bg-gray-100/30 transition-colors'>
                  <span className="text-xxs text-gray-400 font-semibold uppercase tracking-wider">{item.label}</span>
                  <span className='font-bold text-gray-800 text-sm mt-1.5'>{item.text}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="pt-2">
              <h2 className='text-lg font-bold text-gray-900 mb-3'>Description</h2>
              <p className='text-gray-600 leading-relaxed'>{car.description}</p>
            </div>

            <hr className='border-gray-200' />

            {/* Features */}
            <div>
              <h2 className='text-lg font-bold text-gray-900 mb-3'>Standard Features</h2>
              <ul className='grid grid-cols-2 gap-3'>
                {["360 Camera", "Bluetooth Connection", "GPS Navigation", "Heated Seats", "Rear View Camera"].map((item) => (
                  <li key={item} className='flex items-center text-gray-600 text-sm'>
                    <svg className="h-4.5 w-4.5 text-green-500 mr-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <hr className='border-gray-200' />

            {/* Reviews Section */}
            <div className="space-y-6 pt-2">
              <h2 className='text-xl font-bold text-gray-900'>Customer Reviews</h2>
              
              {/* Reviews List */}
              <div className="space-y-4">
                {reviewsList.length > 0 ? (
                  reviewsList.map((rev) => (
                    <div key={rev.id} className="bg-gray-50/50 border border-gray-100 rounded-2xl p-5 flex gap-4 items-start">
                      <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full object-cover shrink-0 border border-gray-200" />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <p className="font-semibold text-gray-800 text-sm">{rev.name}</p>
                          <span className="text-[10px] text-gray-400 font-medium">{rev.date}</span>
                        </div>
                        {/* stars */}
                        <div className="flex gap-0.5 my-1.5">
                          {[...Array(5)].map((_, i) => (
                            <svg 
                              key={i} 
                              className={`w-4 h-4 ${i < rev.rating ? 'text-amber-500 fill-amber-500' : 'text-gray-200'}`} 
                              viewBox="0 0 20 20" 
                              fill="currentColor"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <p className="text-gray-650 text-xs leading-relaxed mt-2">{rev.comment}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-400 italic">No reviews yet. Be the first to share your rental experience!</p>
                )}
              </div>

              {/* Leave a Review Form (Customer only) */}
              {user ? (
                <form onSubmit={handleReviewSubmit} className="border border-gray-150 rounded-2xl p-6 bg-white space-y-4">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Write a Review</h3>
                  
                  {/* Rating Selector */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-semibold">Your Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((stars) => (
                        <button
                          key={stars}
                          type="button"
                          onClick={() => setNewRating(stars)}
                          className="p-0.5 rounded cursor-pointer transition-transform hover:scale-110 focus:outline-none"
                        >
                          <svg 
                            className={`w-6 h-6 ${stars <= newRating ? 'text-amber-500 fill-amber-500' : 'text-gray-250'}`} 
                            viewBox="0 0 20 20" 
                            fill="currentColor"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Comment Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 font-semibold">Your Comment:</label>
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Share your driving experience, vehicle condition, and rental exchange quality..."
                      rows="3"
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 outline-none focus:border-primary transition-all resize-y"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-primary hover:bg-primary-dull text-white text-xs font-semibold rounded-xl shadow-sm cursor-pointer transition-colors"
                  >
                    Submit Review
                  </button>
                </form>
              ) : (
                <div className="bg-gray-50 rounded-2xl p-5 text-center text-xs text-gray-450 border border-dashed border-gray-200">
                  Please log in to submit a review for this vehicle.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right section - Reservation Sidebar */}
        <div className="lg:col-span-1">
          <form onSubmit={handleBookingSubmit} className='bg-white border border-gray-150 shadow-xl rounded-2xl p-6 space-y-6 text-gray-500 sticky top-24'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-3xl text-gray-950 font-bold'>{currency}{car.pricePerDay}</p>
                <p className='text-xs text-gray-450 mt-0.5'>Pricing includes standard insurance</p>
              </div>
              <span className={`text-xs px-3 py-1 rounded-full font-bold shadow-sm border ${
                car.isAvailable 
                  ? 'bg-green-50 text-green-700 border-green-200' 
                  : 'bg-red-50 text-red-700 border-red-200'
              }`}>
                {car.isAvailable ? 'Available' : 'Unavailable'}
              </span>
            </div>

            <hr className='border-gray-100' />

            <div className='flex flex-col gap-2'>
              <label htmlFor="pickup-date" className="font-semibold text-gray-700 text-xs uppercase tracking-wider">Pickup Date</label>
              <input
                type="date"
                className='border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none px-4 py-2.5 rounded-xl text-gray-800 bg-gray-50/50 transition-all text-xs font-medium'
                required
                id='pickup-date'
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor="return-date" className="font-semibold text-gray-700 text-xs uppercase tracking-wider">Return Date</label>
              <input
                type="date"
                className='border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none px-4 py-2.5 rounded-xl text-gray-800 bg-gray-50/50 transition-all text-xs font-medium'
                required
                id='return-date'
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={pickupDate || new Date().toISOString().split('T')[0]}
              /> 
            </div>

            <button 
              type="submit"
              disabled={!car.isAvailable}
              className={`w-full py-3.5 font-bold text-white rounded-xl shadow-lg transition-all transform hover:scale-[1.01] cursor-pointer text-center block text-sm ${
                car.isAvailable 
                  ? 'bg-primary hover:bg-primary-dull hover:shadow-primary/10' 
                  : 'bg-gray-300 cursor-not-allowed text-gray-450'
              }`}
            >
              {car.isAvailable ? 'Reserve Vehicle' : 'Listing Unavailable'}
            </button>

            <button 
              type="button"
              onClick={handleChatClick}
              className="w-full py-3 border border-borderColor hover:border-primary text-gray-650 hover:text-primary rounded-xl font-bold transition-all text-xs text-center cursor-pointer flex items-center justify-center gap-2 focus:outline-none"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Chat with Host
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 pt-2 border-t border-gray-50">
              <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Secure Reservation • Zero Deposit Required</span>
            </div>
          </form>
        </div>
      </div>

      {/* Stripe-style Mock Checkout Overlay */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[2000] p-4 transition-all duration-300 animate-fadeIn">
          <div className="bg-white w-full max-w-[460px] rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col relative animate-scaleUp">
            
            {/* Header */}
            <div className="p-6 pb-0 flex flex-col items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-50 text-primary px-3 py-1 rounded-full mb-3">
                Secure Checkout
              </span>
              <h2 className="text-xl font-bold text-gray-900">Rental Payment</h2>
              <p className="text-gray-400 text-xs mt-0.5">Powered by Stripe Simulator</p>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-5">
              
              {/* Summary box */}
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 space-y-2 text-xs">
                <div className="flex justify-between font-semibold text-gray-800 text-sm border-b border-gray-150 pb-2 mb-2">
                  <span>{car.brand} {car.model}</span>
                  <span className="text-primary">{currency}{car.pricePerDay}/day</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Rental Period</span>
                  <span className="text-gray-700 font-medium">
                    {Math.max(1, Math.ceil(Math.abs(new Date(returnDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24)))} Days
                  </span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Pickup Location</span>
                  <span className="text-gray-700 font-medium">{car.location}</span>
                </div>
                <div className="flex justify-between text-gray-700 font-bold pt-2 border-t border-gray-150 text-sm">
                  <span>Total Bill</span>
                  <span className="text-primary">
                    {currency}{(Math.max(1, Math.ceil(Math.abs(new Date(returnDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24))) * car.pricePerDay).toLocaleString()}
                  </span>
                </div>
              </div>

              {!checkoutSuccess ? (
                // Credit Card details
                <div className="space-y-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xxs font-bold text-gray-400 uppercase">Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary transition-all text-gray-800 font-semibold"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xxs font-bold text-gray-400 uppercase">Card Details</label>
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        required
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary transition-all text-gray-800 font-mono font-semibold"
                      />
                      <img src="/src/assets/logo.svg" className="absolute right-3 h-4 opacity-10" alt="" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xxs font-bold text-gray-400 uppercase">Expiration</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        required
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary transition-all text-gray-800 font-mono font-semibold text-center"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xxs font-bold text-gray-400 uppercase">CVC</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        required
                        maxLength="3"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary transition-all text-gray-800 font-mono font-semibold text-center"
                      />
                    </div>
                  </div>

                  {/* Submit pay */}
                  <button
                    onClick={handlePay}
                    disabled={checkoutLoading}
                    className="w-full bg-primary hover:bg-primary-dull text-white py-3.5 font-bold rounded-xl transition-all shadow-md shadow-primary/20 transform hover:scale-[1.01] cursor-pointer flex items-center justify-center gap-2 text-sm mt-3"
                  >
                    {checkoutLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing Payment...</span>
                      </>
                    ) : (
                      <span>Complete Checkout</span>
                    )}
                  </button>

                  <button
                    onClick={() => setShowCheckout(false)}
                    disabled={checkoutLoading}
                    className="w-full text-center py-2 text-gray-400 hover:text-gray-600 text-xs font-semibold cursor-pointer"
                  >
                    Cancel Transaction
                  </button>
                </div>
              ) : (
                // Checkout Success Screen
                <div className="flex flex-col items-center py-6 text-center space-y-4 animate-scaleUp">
                  <div className="w-14 h-14 bg-green-50 text-green-500 border border-green-200 rounded-full flex items-center justify-center shadow-md shadow-green-100">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Checkout Complete!</h3>
                    <p className="text-gray-400 text-xs mt-1">Your payment was captured and booking confirmed.</p>
                  </div>

                  <div className="w-full space-y-2 pt-4 border-t border-gray-100">
                    <button
                      onClick={handlePrintReceipt}
                      className="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-primary border border-blue-200 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Print Receipt / Save PDF
                    </button>
                    <button
                      onClick={handleFinishBooking}
                      className="w-full py-2.5 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow shadow-primary/25"
                    >
                      View Booking Ledger
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CarDetails
