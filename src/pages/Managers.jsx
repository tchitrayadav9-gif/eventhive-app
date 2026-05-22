import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import ManagerCard from '../components/ManagerCard';
import { Search, SlidersHorizontal, Users } from 'lucide-react';
import '../styles/index.css';

export default function Managers() {
  const { managers } = useBookings();
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState('');
  const [minExperience, setMinExperience] = useState(0);
  const [selectedSpec, setSelectedSpec] = useState('');

  // Extract query parameters from URL if redirecting from Home search bar
  useEffect(() => {
    const typeQuery = searchParams.get('type');
    if (typeQuery) {
      // Find matching specialization keyword
      if (typeQuery.includes('Wedding')) setSelectedSpec('wedding');
      else if (typeQuery.includes('Birthday')) setSelectedSpec('birthday');
      else if (typeQuery.includes('Corporate')) setSelectedSpec('corporate');
      else if (typeQuery.includes('Anniversary') || typeQuery.includes('Engagement')) setSelectedSpec('engagement');
    }
  }, [searchParams]);

  const filteredManagers = managers.filter(mgr => {
    const matchesName = mgr.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesExp = mgr.experience >= minExperience;
    
    let matchesSpec = true;
    if (selectedSpec === 'wedding') matchesSpec = mgr.specialization.toLowerCase().includes('wedding');
    else if (selectedSpec === 'birthday') matchesSpec = mgr.specialization.toLowerCase().includes('birthday') || mgr.specialization.toLowerCase().includes('baby');
    else if (selectedSpec === 'corporate') matchesSpec = mgr.specialization.toLowerCase().includes('corporate');
    else if (selectedSpec === 'engagement') matchesSpec = mgr.specialization.toLowerCase().includes('engagement') || mgr.specialization.toLowerCase().includes('anniversary');

    return matchesName && matchesExp && matchesSpec;
  });

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Certified Event Managers</h2>
        <p className="section-subtitle">Our planners coordinate all staff, supervise operations, and ensure a seamless, stress-free execution of your event.</p>

        {/* Filter bar */}
        <div className="card-glass" style={{ padding: '20px', marginBottom: '40px' }}>
          <div className="grid grid-cols-3" style={{ gap: '20px' }}>
            {/* Search */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Search Manager</label>
              <div className="search-input-inner">
                <Search size={16} />
                <input 
                  type="text" 
                  placeholder="e.g. Aryan, Priya..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-control"
                />
              </div>
            </div>

            {/* Specialization */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Specialization</label>
              <select 
                value={selectedSpec} 
                onChange={(e) => setSelectedSpec(e.target.value)}
                className="form-control"
              >
                <option value="">All Specializations</option>
                <option value="wedding">Weddings & Receptions</option>
                <option value="birthday">Birthdays & Kid Parties</option>
                <option value="corporate">Corporate Conferences & Galas</option>
                <option value="engagement">Proposal & Engagement / Anniversary</option>
              </select>
            </div>

            {/* Minimum Experience */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Minimum Experience: {minExperience} Years</label>
              <div style={{ display: 'flex', alignCenter: 'center', gap: '10px', height: '48px', alignItems: 'center' }}>
                <input 
                  type="range" 
                  min="0" 
                  max="12" 
                  value={minExperience}
                  onChange={(e) => setMinExperience(parseInt(e.target.value))}
                  style={{ flex: 1, accentColor: 'var(--primary)' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Managers Grid */}
        {filteredManagers.length === 0 ? (
          <div className="card-glass text-center animate-fade-in" style={{ padding: '60px' }}>
            <Users size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 16px auto' }} />
            <h3>No Planners Found</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Adjust your filters or query to find active planners.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 animate-fade-in" style={{ gap: '30px' }}>
            {filteredManagers.map(mgr => (
              <ManagerCard key={mgr.id} manager={mgr} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
