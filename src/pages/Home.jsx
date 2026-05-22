import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import HeroSection from '../components/HeroSection';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import ServiceCard from '../components/ServiceCard';
import ManagerCard from '../components/ManagerCard';
import Testimonials from '../components/Testimonials';
import { Calendar, CheckCircle2, UserCheck, ShieldCheck } from 'lucide-react';
import '../styles/index.css';

export default function Home() {
  const { categories, services, managers } = useBookings();
  const navigate = useNavigate();

  // Filter 4 services and 3 managers for preview
  const featuredServices = services.slice(0, 4);
  const featuredManagers = managers.slice(0, 3);

  const handleSearch = (searchParams) => {
    const queryParts = [];
    if (searchParams.eventType) queryParts.push(`type=${encodeURIComponent(searchParams.eventType)}`);
    if (searchParams.date) queryParts.push(`date=${encodeURIComponent(searchParams.date)}`);
    if (searchParams.venue) queryParts.push(`venue=${encodeURIComponent(searchParams.venue)}`);
    
    const queryString = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';
    navigate(`/managers${queryString}`);
  };

  return (
    <div className="home-page-wrapper">
      {/* Hero Banner */}
      <HeroSection />

      {/* Search Input bar */}
      <div className="container">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Occasions / Categories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Select Your Occasion</h2>
          <p className="section-subtitle">We plan bespoke celebrations customized perfectly to your exact wishes and dreams.</p>
          
          <div className="grid grid-cols-3" style={{ gap: '30px' }}>
            {categories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Timeline */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <h2 className="section-title">How EventHive Works</h2>
          <p className="section-subtitle">Coordinate your milestone event in just four easy steps.</p>
          
          <div className="grid grid-cols-4 text-center" style={{ gap: '30px' }}>
            <div className="card-glass" style={{ padding: '32px 20px', border: 'none' }}>
              <div className="avatar-circle" style={{ margin: '0 auto 16px auto', background: 'var(--primary-light)', color: 'var(--primary)', width: '60px', height: '60px' }}>
                <Calendar size={28} />
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>1. Choose Occasion</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Select from weddings, birthdays, anniversaries or custom events.</p>
            </div>

            <div className="card-glass" style={{ padding: '32px 20px', border: 'none' }}>
              <div className="avatar-circle" style={{ margin: '0 auto 16px auto', background: 'var(--secondary-light)', color: 'var(--secondary)', width: '60px', height: '60px' }}>
                <CheckCircle2 size={28} />
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>2. Select Services</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Choose catering, floral décor, photographers, and audio-visuals.</p>
            </div>

            <div className="card-glass" style={{ padding: '32px 20px', border: 'none' }}>
              <div className="avatar-circle" style={{ margin: '0 auto 16px auto', background: 'var(--accent-light)', color: 'var(--accent)', width: '60px', height: '60px' }}>
                <UserCheck size={28} />
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>3. Hire Manager</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Assign a dedicated professional planner to coordinate staff.</p>
            </div>

            <div className="card-glass" style={{ padding: '32px 20px', border: 'none' }}>
              <div className="avatar-circle" style={{ margin: '0 auto 16px auto', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', width: '60px', height: '60px' }}>
                <ShieldCheck size={28} />
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>4. Pay & Relax</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Make secure payment online. Sit back and watch your event unfold.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Popular Celebration Services</h2>
          <p className="section-subtitle">Hire direct specialist crew and staff to execute specific duties at your venue.</p>
          
          <div className="grid grid-cols-4" style={{ gap: '24px' }}>
            {featuredServices.map(srv => (
              <ServiceCard key={srv.id} service={srv} />
            ))}
          </div>
          
          <div className="text-center" style={{ marginTop: '40px' }}>
            <button onClick={() => navigate('/services')} className="btn btn-outline">
              View All Services
            </button>
          </div>
        </div>
      </section>

      {/* Featured Planners / Managers */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <h2 className="section-title">Top Event Managers</h2>
          <p className="section-subtitle">Our certified star planners carry years of experience coordinating elite occasions.</p>
          
          <div className="grid grid-cols-3" style={{ gap: '30px' }}>
            {featuredManagers.map(mgr => (
              <ManagerCard key={mgr.id} manager={mgr} />
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '40px' }}>
            <button onClick={() => navigate('/managers')} className="btn btn-outline">
              View All Managers
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />
    </div>
  );
}
