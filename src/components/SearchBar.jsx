import React, { useState } from 'react';
import { Search, Calendar, MapPin } from 'lucide-react';
import '../styles/components.css';

export default function SearchBar({ onSearch }) {
  const [eventType, setEventType] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ eventType, date, venue });
    }
  };

  return (
    <form className="search-bar-wrapper" onSubmit={handleSubmit}>
      {/* Event Type Select */}
      <div className="search-field">
        <label>Looking For</label>
        <div className="search-input-inner">
          <Search size={16} />
          <select 
            value={eventType} 
            onChange={(e) => setEventType(e.target.value)}
            className="form-control"
          >
            <option value="">All Occasions</option>
            <option value="Wedding & Reception">Wedding & Reception</option>
            <option value="Birthday Celebrations">Birthday Celebrations</option>
            <option value="Corporate Seminars & Galas">Corporate Seminars & Galas</option>
            <option value="Anniversary Dinners">Anniversary Dinners</option>
            <option value="Baby Showers">Baby Showers</option>
            <option value="Proposal & Engagements">Proposal & Engagements</option>
          </select>
        </div>
      </div>

      {/* Date Input */}
      <div className="search-field">
        <label>Event Date</label>
        <div className="search-input-inner">
          <Calendar size={16} />
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)}
            className="form-control"
          />
        </div>
      </div>

      {/* Venue/Location */}
      <div className="search-field">
        <label>Preferred City</label>
        <div className="search-input-inner">
          <MapPin size={16} />
          <input 
            type="text" 
            placeholder="e.g. Hyderabad, Mumbai..." 
            value={venue} 
            onChange={(e) => setVenue(e.target.value)}
            className="form-control"
          />
        </div>
      </div>

      {/* Submit Button */}
      <button type="submit" className="btn btn-primary" style={{ height: '48px', padding: '0 32px' }}>
        Find Managers
      </button>
    </form>
  );
}
