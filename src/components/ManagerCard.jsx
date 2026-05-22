import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { Heart, Briefcase, Award, Star, PhoneCall } from 'lucide-react';
import '../styles/components.css';

export default function ManagerCard({ manager }) {
  const { favorites, toggleFavorite } = useBookings();
  const navigate = useNavigate();
  
  const isFavorite = favorites.includes(manager.id);

  const handleHireClick = () => {
    navigate(`/booking?manager=${manager.id}`);
  };

  const handleContactClick = () => {
    alert(`Contact ${manager.name} at: ${manager.contact}\nAvailability: Mon - Sat (9 AM - 6 PM)`);
  };

  return (
    <div className="card-glass">
      <div className="card-image-wrapper">
        <img src={manager.image} alt={manager.name} style={{ objectPosition: 'top' }} />
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(manager.id);
          }} 
          className={`card-favorite-btn ${isFavorite ? 'active' : ''}`}
          aria-label="Add to Favorites"
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <span className="badge badge-primary" style={{ position: 'absolute', bottom: '12px', left: '12px' }}>
          {manager.experience} yrs Experience
        </span>
      </div>

      <div className="card-content">
        <h3 className="card-title">{manager.name}</h3>
        <span className="badge badge-accent" style={{ width: 'fit-content', marginBottom: '12px', textTransform: 'none' }}>
          {manager.specialization}
        </span>
        
        <div className="card-meta-list">
          <div className="card-meta-item">
            <Star size={16} color="#fbbf24" fill="#fbbf24" />
            <span><strong>{manager.rating}</strong> Rating score</span>
          </div>
          <div className="card-meta-item">
            <Award size={16} className="text-gradient" />
            <span><strong>{manager.eventsCompleted}+</strong> Completed Bookings</span>
          </div>
        </div>

        <div className="card-footer" style={{ gap: '10px' }}>
          <button onClick={handleContactClick} className="btn btn-outline" style={{ flex: 1, padding: '8px 12px' }}>
            <PhoneCall size={16} /> Contact
          </button>
          <button onClick={handleHireClick} className="btn btn-primary" style={{ flex: 1.2, padding: '8px 12px' }}>
            Hire Planner
          </button>
        </div>
      </div>
    </div>
  );
}
