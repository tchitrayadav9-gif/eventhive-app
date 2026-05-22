import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { Star, ShieldAlert, Sparkles, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import '../styles/index.css';

export default function Categories() {
  const { categories, managers } = useBookings();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState('wedding');

  useEffect(() => {
    const querySelect = searchParams.get('select');
    if (querySelect && categories.some(c => c.id === querySelect)) {
      setSelectedId(querySelect);
    }
  }, [searchParams, categories]);

  const activeCategory = categories.find(c => c.id === selectedId) || categories[0];

  // Find managers specialized in this category
  // Simple match logic based on specialization text containing keyword
  const getKeyword = (id) => {
    if (id === 'wedding') return 'Wedding';
    if (id === 'birthday') return 'Birthday';
    if (id === 'corporate') return 'Corporate';
    if (id === 'anniversary') return 'Anniversary';
    if (id === 'babyshower') return 'Baby';
    if (id === 'engagement') return 'Engagement';
    return '';
  };

  const matchingManagers = managers.filter(m => 
    m.specialization.toLowerCase().includes(getKeyword(activeCategory.id).toLowerCase())
  );

  const handleBookOccasion = () => {
    navigate(`/booking?type=${encodeURIComponent(activeCategory.name)}`);
  };

  return (
    <div className="section">
      <div className="container">
        <h2 className="section-title">Event Occasions</h2>
        <p className="section-subtitle">Select an event type to view custom services, estimates, and available event coordinators.</p>

        <div className="dashboard-grid">
          {/* Left panel: Category Side Nav */}
          <div className="card-glass" style={{ padding: '16px', alignSelf: 'start' }}>
            <h3 style={{ fontSize: '1rem', padding: '8px 12px 16px 12px', borderBottom: '1px solid var(--border-color)', marginBottom: '12px' }}>
              Select Event Type
            </h3>
            <div className="dashboard-sidebar-nav">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedId(cat.id)}
                  className={`dashboard-nav-item ${selectedId === cat.id ? 'active' : ''}`}
                  style={{ width: '100%' }}
                >
                  {cat.id === 'wedding' && '💍 '}
                  {cat.id === 'birthday' && '🎂 '}
                  {cat.id === 'corporate' && '🏢 '}
                  {cat.id === 'anniversary' && '💖 '}
                  {cat.id === 'babyshower' && '🍼 '}
                  {cat.id === 'engagement' && '✨ '}
                  {cat.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Right panel: Category details */}
          <div className="card-glass" style={{ padding: '0', overflow: 'hidden' }}>
            {/* Main Category Image */}
            <div style={{ height: '300px', width: '100%', position: 'relative' }}>
              <img 
                src={activeCategory.image} 
                alt={activeCategory.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
              <div style={{ 
                position: 'absolute', 
                bottom: '0', 
                left: '0', 
                right: '0', 
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
                padding: '30px 40px',
                color: 'white'
              }}>
                <span className="badge badge-accent" style={{ marginBottom: '10px' }}>Occasion Pack</span>
                <h1 style={{ color: 'white', fontSize: '2.5rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                  {activeCategory.name}
                </h1>
              </div>
            </div>

            {/* Inner Details Container */}
            <div style={{ padding: '40px' }}>
              <div className="grid grid-cols-2" style={{ gap: '40px', marginBottom: '32px' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Overview</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '24px' }}>
                    {activeCategory.description}
                  </p>
                  
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Standard Inclusion</h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <li className="d-flex align-center" style={{ gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle size={16} className="text-gradient" style={{ color: 'var(--success)' }} />
                      <span>Dedicated Manager & Coordinators</span>
                    </li>
                    <li className="d-flex align-center" style={{ gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle size={16} className="text-gradient" style={{ color: 'var(--success)' }} />
                      <span>Theme Stage Setup & Floral Decor</span>
                    </li>
                    <li className="d-flex align-center" style={{ gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle size={16} className="text-gradient" style={{ color: 'var(--success)' }} />
                      <span>Customized Catering Buffet Options</span>
                    </li>
                    <li className="d-flex align-center" style={{ gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle size={16} className="text-gradient" style={{ color: 'var(--success)' }} />
                      <span>Venue Booking Assist & Guest Help desk</span>
                    </li>
                  </ul>
                </div>

                {/* Estimate box & Planners */}
                <div style={{ background: 'var(--bg-tertiary)', padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em', marginBottom: '4px' }}>
                      Pricing Estimate
                    </h4>
                    <span style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--primary)' }}>
                      {activeCategory.priceRange}
                    </span>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      *Actual budget varies based on guest count and premium service selections.
                    </p>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                    <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em', marginBottom: '12px' }}>
                      Top Planners For This Occasion
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {matchingManagers.map(mgr => (
                        <div key={mgr.id} className="d-flex align-center" style={{ gap: '12px' }}>
                          <img 
                            src={mgr.image} 
                            alt={mgr.name} 
                            style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-full)', objectFit: 'cover', objectPosition: 'top' }} 
                          />
                          <div style={{ flex: 1 }}>
                            <h5 style={{ fontSize: '0.85rem' }}>{mgr.name}</h5>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{mgr.experience} yrs exp &middot; ⭐ {mgr.rating}</span>
                          </div>
                          <Link to={`/booking?manager=${mgr.id}&type=${encodeURIComponent(activeCategory.name)}`} className="text-btn">Assign</Link>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
                <span className="d-flex align-center" style={{ gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <ShieldCheck size={18} style={{ color: 'var(--success)' }} />
                  <span>100% Satisfaction Guarantee. Safe & Insured.</span>
                </span>
                <button onClick={handleBookOccasion} className="btn btn-primary">
                  Proceed to Book <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
