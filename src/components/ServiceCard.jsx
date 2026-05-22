import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ShieldAlert } from 'lucide-react';
import '../styles/components.css';

export default function ServiceCard({ service }) {
  const navigate = useNavigate();

  const handleBookClick = () => {
    navigate(`/booking?service=${service.id}`);
  };

  return (
    <div className="card-glass">
      <div className="card-image-wrapper">
        <img src={service.image} alt={service.name} />
        <span className="badge badge-accent" style={{ position: 'absolute', bottom: '12px', left: '12px' }}>
          ⭐ {service.rating}
        </span>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{service.name}</h3>
        <p className="card-desc">{service.description}</p>
        
        <div className="card-footer">
          <div className="card-price">
            <span className="card-price-val">Rs. {service.price.toLocaleString()}</span>
            <span className="card-price-unit">per {service.unit}</span>
          </div>
          <button onClick={handleBookClick} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            Book Service
          </button>
        </div>
      </div>
    </div>
  );
}
