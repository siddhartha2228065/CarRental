import React, { createContext, useState, useEffect } from 'react';
import { dummyCarData, dummyMyBookingsData, dummyUserData } from '../assets/assets';

export const AppContext = createContext();

const mockReviewsPool = [
  { id: 'r1', name: 'Aarav Sharma', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=80', rating: 5, comment: 'Exceptional driving comfort and fuel efficiency. Highly recommended!', date: '2026-05-20' },
  { id: 'r2', name: 'Neha Patel', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=80', rating: 4, comment: 'Clean, well-maintained, and seamless pickup. Will book again!', date: '2026-06-01' },
  { id: 'r3', name: 'Vikram Singh', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=80', rating: 5, comment: 'Outstanding performance. Perfect for a luxury getaway.', date: '2026-06-05' }
];

export const AppContextProvider = ({ children }) => {
  // Load cars
  const [cars, setCars] = useState(() => {
    const savedCars = localStorage.getItem('carrental_cars');
    if (savedCars) {
      try {
        return JSON.parse(savedCars);
      } catch (e) {
        console.error("Failed to parse saved cars", e);
      }
    }
    return dummyCarData.map((car, index) => ({
      ...car,
      isAvailable: car.isAvailable !== undefined ? car.isAvailable : (car.isAvaliable !== undefined ? car.isAvaliable : true),
      reviews: [
        mockReviewsPool[index % mockReviewsPool.length],
        mockReviewsPool[(index + 1) % mockReviewsPool.length]
      ].filter(Boolean)
    }));
  });

  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('carrental_bookings');
    if (savedBookings) {
      try {
        return JSON.parse(savedBookings);
      } catch (e) {
        console.error("Failed to parse saved bookings", e);
      }
    }
    return dummyMyBookingsData;
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('carrental_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        console.error("Failed to parse saved user", e);
      }
    }
    return dummyUserData; // Default user is GreatStack (owner)
  });

  // Wishlist
  const [wishlist, setWishlist] = useState(() => {
    const savedWish = localStorage.getItem('carrental_wishlist');
    return savedWish ? JSON.parse(savedWish) : [];
  });

  // Notifications
  const [notifications, setNotifications] = useState(() => {
    const savedNotifs = localStorage.getItem('carrental_notifications');
    if (savedNotifs) return JSON.parse(savedNotifs);
    return [
      {
        id: 'notif_welcome_cust',
        title: 'Welcome to CarRental!',
        description: 'Explore our fleet of luxury and hybrid cars available at best daily rates.',
        time: new Date(Date.now() - 3600000 * 2).toISOString(),
        read: false,
        role: 'customer'
      },
      {
        id: 'notif_welcome_owner',
        title: 'Welcome to the Owner Panel',
        description: 'Track earnings, add new vehicles, and approve customer rental requests here.',
        time: new Date(Date.now() - 3600000).toISOString(),
        read: false,
        role: 'owner'
      }
    ];
  });

  // Simulated Chat States
  const [chats, setChats] = useState(() => {
    const savedChats = localStorage.getItem('carrental_chats');
    return savedChats ? JSON.parse(savedChats) : [];
  });

  const [activeChatId, setActiveChatId] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('carrental_cars', JSON.stringify(cars));
  }, [cars]);

  useEffect(() => {
    localStorage.setItem('carrental_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('carrental_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('carrental_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('carrental_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('carrental_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('carrental_chats', JSON.stringify(chats));
  }, [chats]);

  // Actions
  const addNotification = (title, description, role = 'customer') => {
    const newNotif = {
      id: 'notif_' + Date.now() + Math.random().toString(36).substr(2, 4),
      title,
      description,
      time: new Date().toISOString(),
      read: false,
      role
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationsRead = (role) => {
    setNotifications(prev => prev.map(n => n.role === role ? { ...n, read: true } : n));
  };

  const clearNotifications = (role) => {
    setNotifications(prev => prev.filter(n => n.role !== role));
  };

  const toggleWishlist = (carId) => {
    setWishlist(prev => prev.includes(carId) ? prev.filter(id => id !== carId) : [...prev, carId]);
  };

  const addReview = (carId, rating, comment) => {
    if (!user) return;
    const newReview = {
      id: 'rev_' + Date.now() + Math.random().toString(36).substr(2, 4),
      name: user.name,
      avatar: user.image || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=80',
      rating: parseInt(rating),
      comment,
      date: new Date().toISOString().split('T')[0]
    };

    setCars(prevCars => prevCars.map(car => {
      if (car._id === carId) {
        return {
          ...car,
          reviews: [newReview, ...(car.reviews || [])]
        };
      }
      return car;
    }));

    const targetCar = cars.find(c => c._id === carId);
    if (targetCar) {
      addNotification(
        "New Review Submitted", 
        `${user.name} left a ${rating}-star review on your ${targetCar.brand} ${targetCar.model}.`, 
        'owner'
      );
    }
  };

  // --- Simulated WebSockets Chat System Actions ---
  const createOrGetChat = (carId) => {
    const car = cars.find(c => c._id === carId);
    if (!car) return null;

    const customerId = user ? user._id : 'customer_guest';
    const customerName = user ? user.name : 'Customer Guest';

    // Find existing chat room
    const existingChat = chats.find(c => c.carId === carId && c.customerId === customerId);
    if (existingChat) return existingChat;

    // Create a new room
    const newChat = {
      id: 'chat_' + Date.now() + Math.random().toString(36).substr(2, 4),
      carId: car._id,
      carBrand: car.brand,
      carModel: car.model,
      carImage: car.image,
      customerName: customerName,
      customerId: customerId,
      ownerId: car.owner,
      messages: [
        {
          sender: 'owner',
          text: `Hi! Thank you for checking out my ${car.brand} ${car.model}. I'm the owner. How can I help you today?`,
          timestamp: new Date().toISOString()
        }
      ]
    };

    setChats(prev => [newChat, ...prev]);
    return newChat;
  };

  const sendMessage = (chatId, text, sender = 'customer') => {
    const time = new Date().toISOString();
    const newMessage = { sender, text, timestamp: time };

    setChats(prevChats => prevChats.map(c => {
      if (c.id === chatId) {
        return {
          ...c,
          messages: [...c.messages, newMessage]
        };
      }
      return c;
    }));

    // Generate notifications
    const targetChat = chats.find(c => c.id === chatId);
    if (!targetChat) return;

    if (sender === 'customer') {
      // Notify Owner
      addNotification(
        "New Message", 
        `Renter ${targetChat.customerName} sent a message regarding ${targetChat.carBrand} ${targetChat.carModel}.`, 
        'owner'
      );

      // Trigger delayed Host/Owner auto-reply simulation
      setTimeout(() => {
        let reply = "Thanks for reaching out! Your message was received. Yes, the vehicle is available for booking.";
        const t = text.toLowerCase();

        if (t.includes('price') || t.includes('cost') || t.includes('discount') || t.includes('cheap')) {
          reply = "The daily pricing is as listed, but it includes basic third-party insurance. For reservations over a week, we can look at a 10% daily rate discount!";
        } else if (t.includes('pickup') || t.includes('deliver') || t.includes('location') || t.includes('where')) {
          reply = `The car is located in ${targetChat.carBrand === 'Mustang' ? 'Lucknow' : 'Varanasi'}. We can coordinate keys exchange at local transit centers or airports for a minor delivery fee.`;
        } else if (t.includes('document') || t.includes('license') || t.includes('require') || t.includes('id')) {
          reply = "You will just need to show your original driving license and verification ID (Passport/Aadhaar) at pickup. No advance security deposits are collected.";
        } else if (t.includes('condition') || t.includes('clean') || t.includes('damage') || t.includes('scratch')) {
          reply = "All our vehicles are thoroughly detailed, cleaned, and undergo mechanical checkups before every rental trip. It will be delivered with a full fuel tank.";
        } else if (t.includes('cancel') || t.includes('refund')) {
          reply = "Yes, we support free cancellation up to 24 hours prior to your scheduled pickup time. Full refunds are credited back instantly.";
        }

        const replyMessage = {
          sender: 'owner',
          text: reply,
          timestamp: new Date().toISOString()
        };

        setChats(prev => prev.map(c => {
          if (c.id === chatId) {
            // Check if owner actually sent a reply already to avoid duplicate timers
            return {
              ...c,
              messages: [...c.messages, replyMessage]
            };
          }
          return c;
        }));

        // Notify Customer of owner response
        addNotification(
          "Message from Host", 
          `Host replied: "${reply.substring(0, 45)}..."`, 
          'customer'
        );
      }, 1500);
    } else {
      // Owner sent the message -> Notify Customer
      addNotification(
        "Message from Host", 
        `Host sent: "${text.substring(0, 45)}..."`, 
        'customer'
      );
    }
  };

  // Car list actions
  const addCar = (carData) => {
    const newCar = {
      _id: 'car_' + Date.now() + Math.random().toString(36).substr(2, 5),
      owner: user ? user._id : '67fe3467ed8a8fe17d0ba6e2',
      isAvailable: true,
      isAvaliable: true,
      reviews: [],
      createdAt: new Date().toISOString(),
      ...carData
    };
    setCars(prevCars => [newCar, ...prevCars]);
    addNotification("New Listing Added", `Your ${newCar.brand} ${newCar.model} has been published successfully.`, 'owner');
    return newCar;
  };

  const deleteCar = (carId) => {
    const targetCar = cars.find(c => c._id === carId);
    setCars(prevCars => prevCars.filter(car => car._id !== carId));
    setBookings(prevBookings => prevBookings.map(b => 
      b.car._id === carId ? { ...b, status: 'cancelled' } : b
    ));

    if (targetCar) {
      addNotification("Listing Deleted", `Your vehicle listing for ${targetCar.brand} ${targetCar.model} was deleted.`, 'owner');
    }
  };

  const toggleCarAvailability = (carId) => {
    setCars(prevCars => prevCars.map(car => {
      if (car._id === carId) {
        const nextVal = !car.isAvailable;
        addNotification("Availability Toggled", `${car.brand} ${car.model} is now ${nextVal ? 'available' : 'unavailable'} for bookings.`, 'owner');
        return {
          ...car,
          isAvailable: nextVal,
          isAvaliable: nextVal
        };
      }
      return car;
    }));
  };

  const addBooking = (carId, pickupDate, returnDate) => {
    const car = cars.find(c => c._id === carId);
    if (!car) return null;

    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    const totalPrice = diffDays * car.pricePerDay;

    const newBooking = {
      _id: 'booking_' + Date.now() + Math.random().toString(36).substr(2, 5),
      car: car,
      user: user ? user._id : 'customer_guest',
      owner: car.owner,
      pickupDate: new Date(pickupDate).toISOString(),
      returnDate: new Date(returnDate).toISOString(),
      status: 'pending',
      price: totalPrice,
      createdAt: new Date().toISOString()
    };

    setBookings(prevBookings => [newBooking, ...prevBookings]);

    addNotification(
      "Booking Requested", 
      `Your reservation for ${car.brand} ${car.model} is pending owner confirmation.`, 
      'customer'
    );
    addNotification(
      "New Booking Request", 
      `A customer requested a booking for ${car.brand} ${car.model} from ${pickupDate} to ${returnDate}.`, 
      'owner'
    );

    return newBooking;
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings(prevBookings => prevBookings.map(b => {
      if (b._id === bookingId) {
        let statusTitle = "Booking Updated";
        let statusMsg = `Your booking for ${b.car.brand} ${b.car.model} has been set to ${status}.`;
        
        if (status === 'confirmed') {
          statusTitle = "Booking Approved!";
          statusMsg = `Great news! The owner approved your reservation for ${b.car.brand} ${b.car.model}.`;
        } else if (status === 'cancelled') {
          statusTitle = "Booking Cancelled";
          statusMsg = `Your reservation for ${b.car.brand} ${b.car.model} has been cancelled.`;
        } else if (status === 'completed') {
          statusTitle = "Rental Completed";
          statusMsg = `Hope you enjoyed your ride! Your rental for ${b.car.brand} ${b.car.model} is marked completed.`;
        }

        addNotification(statusTitle, statusMsg, 'customer');

        addNotification(
          "Booking Status Changed", 
          `Reservation #${bookingId.substring(8, 12)} for ${b.car.brand} ${b.car.model} marked as ${status}.`, 
          'owner'
        );

        return { ...b, status };
      }
      return b;
    }));
  };

  const loginUser = (email, role) => {
    if (role === 'owner') {
      setUser(dummyUserData);
    } else {
      setUser({
        _id: 'cust_great',
        name: email.split('@')[0],
        email: email,
        role: 'customer',
        image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'
      });
    }
    setShowLogin(false);
  };

  const logoutUser = () => {
    setUser(null);
  };

  return (
    <AppContext.Provider value={{
      cars,
      bookings,
      user,
      showLogin,
      setShowLogin,
      wishlist,
      notifications,
      chats,
      activeChatId,
      setActiveChatId,
      toggleWishlist,
      addNotification,
      markNotificationsRead,
      clearNotifications,
      addReview,
      addCar,
      deleteCar,
      toggleCarAvailability,
      addBooking,
      updateBookingStatus,
      loginUser,
      logoutUser,
      createOrGetChat,
      sendMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};
