import React, { useState } from 'react';
import { useBookings } from '../context/BookingContext';
import ServiceCard from '../components/ServiceCard';
import { Search, SlidersHorizontal } from 'lucide-react';
import '../styles/index.css';

export default function Services() {
  const { services } = useBookings();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  // Filter groups
  const filterGroups = [
    { id: 'all', label: 'All Services' },
    { id: 'decor', label: 'Decoration & Stage' },
    { id: 'hospitality', label: 'Food & Make-over' },
    { id: 'media', label: 'Media & Entertainment' },
    { id: 'utility', label: 'Support Staff & Help' }
  ];

  const belongsToGroup = (serviceId, group) => {
    if (group === 'all') return true;
    if (group === 'decor') return ['decoration', 'lighting'].includes(serviceId);
    if (group === 'hospitality') return ['catering', 'makeup'].includes(serviceId);
    if (group === 'media') return ['photography', 'dj'].includes(serviceId);
    if (group === 'utility') return ['security', 'cleaning'].includes(serviceId);
    return false;
  };

  const filteredServices = services.filter(srv => {
    const matchesSearch = srv.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          srv.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = belongsToGroup(srv.id, activeFilter);
    return matchesSearch && matchesFilter;
  });

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Specialist Event Services</h2>
        <p className="section-subtitle">Book certified workers, decorators, and caterers directly. Mix and match services to customize your event package.</p>

        {/* Filter Toolbar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
          <div className="grid grid-cols-2" style={{ gap: '20px', alignItems: 'center' }}>
            {/* Search Input */}
            <div className="search-input-inner">
              <Search size={18} style={{ left: '16px' }} />
              <input 
                type="text" 
                placeholder="Search decorator, photographer, sounds..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control"
                style={{ paddingLeft: '44px' }}
              />
            </div>

            {/* Filter Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'flex-end' }}>
              {filterGroups.map(grp => (
                <button
                  key={grp.id}
                  onClick={() => setActiveFilter(grp.id)}
                  className={`btn ${activeFilter === grp.id ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '8px 16px', fontSize: '0.85rem', borderRadius: 'var(--radius-full)' }}
                >
                  {grp.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="card-glass text-center animate-fade-in" style={{ padding: '60px' }}>
            <SlidersHorizontal size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 16px auto' }} />
            <h3>No Services Found</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Try resetting your search query or choosing another group filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 animate-fade-in" style={{ gap: '24px' }}>
            {filteredServices.map(srv => (
              <ServiceCard key={srv.id} service={srv} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
