import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Users } from 'lucide-react';
import '../styles/components.css';

export default function CategoryCard({ category }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/categories?select=${category.id}`);
  };

  return (
    <div className="category-item-card" onClick={handleCardClick}>
      <img src={category.image} alt={category.name} className="category-item-img" />
      <div className="category-item-body">
        <h3 className="category-item-title">{category.name}</h3>
        <p className="category-item-desc">{category.description}</p>
        
        <div className="category-item-meta">
          <div className="d-flex align-center" style={{ gap: '4px' }}>
            <Users size={14} className="text-gradient" />
            <span>{category.availableManagers} Managers</span>
          </div>
          <span style={{ fontWeight: '700', color: 'var(--primary)' }}>{category.priceRange.split(' - ')[0]}</span>
        </div>
      </div>
    </div>
  );
}
