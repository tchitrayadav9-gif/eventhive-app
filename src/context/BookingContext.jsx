import React, { createContext, useContext, useState, useEffect } from 'react';

const BookingContext = createContext();

const BOOKINGS_KEY = 'eventhive_bookings';
const FAVORITES_KEY = 'eventhive_favorites';
const NOTIFICATIONS_KEY = 'eventhive_notifications';

// Dummy Categories
const EVENT_CATEGORIES = [
  {
    id: 'wedding',
    name: 'Wedding & Reception',
    description: 'Bespoke design, coordination, and execution for your dream wedding.',
    priceRange: 'Rs. 2,00,000 - 15,00,000',
    availableManagers: 4,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'birthday',
    name: 'Birthday Celebrations',
    description: 'Themed decorations, catering, and entertainment for all ages.',
    priceRange: 'Rs. 25,000 - 2,00,000',
    availableManagers: 3,
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'corporate',
    name: 'Corporate Seminars & Galas',
    description: 'Seamless corporate planning, audio-visuals, and professional styling.',
    priceRange: 'Rs. 1,00,000 - 8,00,000',
    availableManagers: 2,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'anniversary',
    name: 'Anniversary Dinners',
    description: 'Celebrate lasting love with intimate fine dining setups and ambient music.',
    priceRange: 'Rs. 40,000 - 3,00,000',
    availableManagers: 3,
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'babyshower',
    name: 'Baby Showers',
    description: 'Whimsical themes, gender reveal stages, and delightful dessert bars.',
    priceRange: 'Rs. 15,000 - 1,50,000',
    availableManagers: 2,
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'engagement',
    name: 'Proposal & Engagements',
    description: 'Romantic light backdrops, floral decorations, and catering for loved ones.',
    priceRange: 'Rs. 50,000 - 4,00,000',
    availableManagers: 4,
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=600&auto=format&fit=crop'
  }
];

// Dummy Services
const SERVICES = [
  {
    id: 'decoration',
    name: 'Floral & Venue Decoration',
    description: 'Stunning premium flower arches, custom table setting, and drapes.',
    price: 25000,
    unit: 'event',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'catering',
    name: 'Multi-Cuisine Catering',
    description: 'Buffet options with high-quality vegan, vegetarian, and non-veg cuisines.',
    price: 950,
    unit: 'guest',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'photography',
    name: 'Candid & Cinematic Photography',
    description: 'Professional photographers, 4K videography, candid albums, and drone footage.',
    price: 45000,
    unit: 'day',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'dj',
    name: 'DJ & Sound System',
    description: 'Top-tier music systems, dynamic lights, and professional party DJs.',
    price: 30000,
    unit: 'event',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'makeup',
    name: 'Bridal & Party Makeup',
    description: 'HD makeup by top cosmetics experts for the bridal party and guests.',
    price: 15000,
    unit: 'person',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'lighting',
    name: 'Ambience & Stage Lighting',
    description: 'Fairy lights, LED backlighting, strobe lights, and spotlights.',
    price: 12000,
    unit: 'event',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'security',
    name: 'Bouncer & Crowd Security',
    description: 'Trained professional security guards to manage entry gates and safety.',
    price: 6000,
    unit: 'guard/day',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'cleaning',
    name: 'Cleanup & Waste Disposal Staff',
    description: 'Complete pre-setup preparation and post-event waste management crew.',
    price: 5000,
    unit: 'crew/day',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop'
  }
];

// Dummy Managers
const MANAGERS = [
  {
    id: 'aryan',
    name: 'Aryan Sharma',
    experience: 8,
    rating: 4.9,
    eventsCompleted: 142,
    specialization: 'Weddings & Corporate Galas',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    contact: '+91-98765-43210'
  },
  {
    id: 'priya',
    name: 'Priya Kapoor',
    experience: 6,
    rating: 4.8,
    eventsCompleted: 98,
    specialization: 'Birthdays & Baby Showers',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    contact: '+91-98765-11223'
  },
  {
    id: 'vikram',
    name: 'Vikram Malhotra',
    experience: 12,
    rating: 4.95,
    eventsCompleted: 264,
    specialization: 'Corporate Seminars & High-Profile Dinners',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    contact: '+91-98765-99887'
  },
  {
    id: 'sneha',
    name: 'Sneha Reddy',
    experience: 5,
    rating: 4.7,
    eventsCompleted: 78,
    specialization: 'Engagements & Theme Anniversaries',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop',
    contact: '+91-98765-55443'
  },
  {
    id: 'rahul',
    name: 'Rahul Verma',
    experience: 7,
    rating: 4.8,
    eventsCompleted: 115,
    specialization: 'Private Reunions & Farewell Parties',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop',
    contact: '+91-98765-33221'
  }
];

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Load initial bookings
  useEffect(() => {
    const storedBookings = localStorage.getItem(BOOKINGS_KEY);
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    } else {
      // Setup standard template bookings
      const initialBookings = [
        {
          id: 'b-001',
          name: 'Rajesh Kumar',
          email: 'rajesh@example.com',
          eventType: 'Wedding & Reception',
          date: '2026-06-15',
          venue: 'Grand Palace Hall, New Delhi',
          guests: 350,
          services: ['decoration', 'catering', 'photography', 'lighting'],
          managerId: 'aryan',
          budget: 850000,
          phone: '9876543211',
          status: 'Confirmed',
          paymentStatus: 'Paid',
          dateBooked: '2026-05-18'
        },
        {
          id: 'b-002',
          name: 'Meera Sen',
          email: 'meera@example.com',
          eventType: 'Birthday Celebrations',
          date: '2026-05-10',
          venue: 'Obsidian Club Lounge, Bangalore',
          guests: 50,
          services: ['decoration', 'dj', 'catering'],
          managerId: 'priya',
          budget: 95000,
          phone: '9988776655',
          status: 'Completed',
          paymentStatus: 'Paid',
          dateBooked: '2026-04-20',
          review: {
            rating: 5,
            comment: 'Absolutely spectacular birthday setup! Priya managed everything seamlessly.'
          }
        }
      ];
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(initialBookings));
      setBookings(initialBookings);
    }

    const storedFavorites = localStorage.getItem(FAVORITES_KEY);
    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites));
    }

    const storedNotifications = localStorage.getItem(NOTIFICATIONS_KEY);
    if (storedNotifications) {
      setNotifications(JSON.parse(storedNotifications));
    } else {
      const defaultNotifications = [
        { id: 1, text: 'Welcome to EventHive! Start planning your dream events.', date: new Date().toLocaleDateString(), read: false },
        { id: 2, text: 'Upcoming booking alert: Wedding & Reception on June 15th.', date: new Date().toLocaleDateString(), read: false }
      ];
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(defaultNotifications));
      setNotifications(defaultNotifications);
    }
  }, []);

  const addBooking = (bookingData) => {
    const newBooking = {
      id: `b-${Math.floor(1000 + Math.random() * 9000)}`,
      ...bookingData,
      status: 'Pending',
      paymentStatus: bookingData.paymentStatus || 'Pending',
      dateBooked: new Date().toISOString().split('T')[0]
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));

    // Send notification
    const newNotif = {
      id: Date.now(),
      text: `New booking submitted: ${bookingData.eventType} scheduled for ${bookingData.date}!`,
      date: new Date().toLocaleDateString(),
      read: false
    };
    const updatedNotifs = [newNotif, ...notifications];
    setNotifications(updatedNotifs);
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updatedNotifs));

    return newBooking;
  };

  const cancelBooking = (id) => {
    const updatedBookings = bookings.map(b => 
      b.id === id ? { ...b, status: 'Cancelled' } : b
    );
    setBookings(updatedBookings);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));

    // Send notification
    const booking = bookings.find(b => b.id === id);
    const newNotif = {
      id: Date.now(),
      text: `Booking canceled: ${booking?.eventType || 'Event'} on ${booking?.date}`,
      date: new Date().toLocaleDateString(),
      read: false
    };
    const updatedNotifs = [newNotif, ...notifications];
    setNotifications(updatedNotifs);
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updatedNotifs));
  };

  const submitReview = (bookingId, rating, comment) => {
    const updatedBookings = bookings.map(b => 
      b.id === bookingId ? { ...b, review: { rating, comment } } : b
    );
    setBookings(updatedBookings);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));
  };

  const toggleFavorite = (managerId) => {
    let updatedFavorites;
    if (favorites.includes(managerId)) {
      updatedFavorites = favorites.filter(id => id !== managerId);
    } else {
      updatedFavorites = [...favorites, managerId];
    }
    setFavorites(updatedFavorites);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
  };

  const markAllNotificationsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
  };

  const clearNotifications = () => {
    setNotifications([]);
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify([]));
  };

  return (
    <BookingContext.Provider value={{
      categories: EVENT_CATEGORIES,
      services: SERVICES,
      managers: MANAGERS,
      bookings,
      favorites,
      notifications,
      addBooking,
      cancelBooking,
      submitReview,
      toggleFavorite,
      markAllNotificationsRead,
      clearNotifications
    }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBookings = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
};
