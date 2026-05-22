import React, { useState } from 'react';
import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ManagerCard from '../components/ManagerCard';
import { 
  Calendar, CreditCard, Layers, XCircle, Star, Bell, 
  MapPin, Users, Heart, ClipboardCheck, MessageSquare, 
  Check, Info, X
} from 'lucide-react';
import '../styles/index.css';

export default function Dashboard() {
  const { 
    bookings, favorites, notifications, managers, 
    services, cancelBooking, submitReview, clearNotifications 
  } = useBookings();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Active dashboard view state: 'overview' | 'bookings' | 'saved' | 'notifs'
  const [activeTab, setActiveTab] = useState('overview');

  // Bookings list filter state: 'all' | 'upcoming' | 'history'
  const [bookingFilter, setBookingFilter] = useState('all');

  // Review modal state
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewBookingId, setReviewBookingId] = useState(null);
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');

  // Protect route
  if (!user) {
    return (
      <div className="section text-center">
        <div className="container" style={{ maxWidth: '400px' }}>
          <div className="card-glass" style={{ padding: '40px' }}>
            <Info size={40} className="text-gradient" style={{ margin: '0 auto 16px auto' }} />
            <h3>Login Required</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px', marginBottom: '24px' }}>
              Please login or register to access your personal EventHive dashboard.
            </p>
            <button onClick={() => navigate('/login')} className="btn btn-primary" style={{ width: '100%' }}>
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Calculate user statistics
  const userBookings = bookings.filter(b => b.email.toLowerCase() === user.email.toLowerCase());
  const activeBookingsCount = userBookings.filter(b => b.status === 'Confirmed' || b.status === 'Pending').length;
  const completedBookingsCount = userBookings.filter(b => b.status === 'Completed').length;
  const totalSpend = userBookings.reduce((sum, b) => b.status !== 'Cancelled' ? sum + b.budget : sum, 0);

  // Filtered bookings list
  const getFilteredBookings = () => {
    return userBookings.filter(b => {
      if (bookingFilter === 'upcoming') return b.status === 'Confirmed' || b.status === 'Pending';
      if (bookingFilter === 'history') return b.status === 'Completed' || b.status === 'Cancelled';
      return true;
    });
  };

  const handleCancelBooking = (id) => {
    if (window.confirm('Are you sure you want to cancel this event booking? (This will coordinate cancellation with your assigned planner)')) {
      cancelBooking(id);
    }
  };

  const openReviewModal = (bookingId) => {
    setReviewBookingId(bookingId);
    setRatingInput(5);
    setCommentInput('');
    setReviewModalOpen(true);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    submitReview(reviewBookingId, ratingInput, commentInput);
    setReviewModalOpen(false);
    alert('Thank you for rating your event coordinators and workers!');
  };

  // Get favorited managers
  const favoritedManagersList = managers.filter(m => favorites.includes(m.id));

  return (
    <div className="section">
      <div className="container">
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>User Dashboard</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
          Manage your registered occasion dates, review planners, and check staff rosters.
        </p>

        <div className="dashboard-grid">
          {/* Sidebar */}
          <div className="dashboard-sidebar">
            <div className="card-glass dashboard-sidebar-card">
              <div className="dashboard-sidebar-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{user.name}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user.email}</p>
            </div>

            <div className="card-glass" style={{ padding: '12px' }}>
              <div className="dashboard-sidebar-nav">
                <button 
                  onClick={() => setActiveTab('overview')} 
                  className={`dashboard-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                >
                  <Layers size={18} /> Overview Stats
                </button>
                <button 
                  onClick={() => setActiveTab('bookings')} 
                  className={`dashboard-nav-item ${activeTab === 'bookings' ? 'active' : ''}`}
                >
                  <Calendar size={18} /> My Bookings ({userBookings.length})
                </button>
                <button 
                  onClick={() => setActiveTab('saved')} 
                  className={`dashboard-nav-item ${activeTab === 'saved' ? 'active' : ''}`}
                >
                  <Heart size={18} /> Saved Planners ({favorites.length})
                </button>
                <button 
                  onClick={() => setActiveTab('notifs')} 
                  className={`dashboard-nav-item ${activeTab === 'notifs' ? 'active' : ''}`}
                >
                  <Bell size={18} /> Notifications ({notifications.length})
                </button>
              </div>
            </div>
          </div>

          {/* Main Area */}
          <div className="dashboard-main-content">
            {/* VIEW 1: Overview */}
            {activeTab === 'overview' && (
              <div className="animate-fade-in">
                {/* Stats widgets */}
                <div className="dashboard-stats-row">
                  <div className="card-glass stat-card">
                    <div className="stat-icon-wrapper" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
                      <Calendar size={24} />
                    </div>
                    <div className="stat-info">
                      <h3>{activeBookingsCount}</h3>
                      <p>Active Events</p>
                    </div>
                  </div>

                  <div className="card-glass stat-card">
                    <div className="stat-icon-wrapper" style={{ background: 'var(--secondary-light)', color: 'var(--secondary)' }}>
                      <CreditCard size={24} />
                    </div>
                    <div className="stat-info">
                      <h3>Rs. {totalSpend.toLocaleString()}</h3>
                      <p>Budget Booked</p>
                    </div>
                  </div>

                  <div className="card-glass stat-card">
                    <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
                      <ClipboardCheck size={24} />
                    </div>
                    <div className="stat-info">
                      <h3>{completedBookingsCount}</h3>
                      <p>Completed Galas</p>
                    </div>
                  </div>
                </div>

                {/* Quick bookings view */}
                <div className="card-glass">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '1.25rem' }}>Upcoming Booking</h3>
                    <button onClick={() => setActiveTab('bookings')} className="text-btn">View All Bookings</button>
                  </div>

                  {userBookings.length === 0 ? (
                    <div className="text-center" style={{ padding: '30px' }}>
                      <p style={{ color: 'var(--text-muted)' }}>You don't have any bookings registered.</p>
                      <button onClick={() => navigate('/booking')} className="btn btn-primary" style={{ marginTop: '16px' }}>
                        Book Your First Event
                      </button>
                    </div>
                  ) : (
                    <div>
                      {/* Pick first confirmed/pending booking */}
                      {userBookings.filter(b => b.status === 'Confirmed' || b.status === 'Pending').slice(0, 1).map(booking => (
                        <div key={booking.id} className="booking-dashboard-card" style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '20px', border: '1px solid var(--border-color)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h4 style={{ fontSize: '1.1rem' }}>{booking.eventType}</h4>
                            <span className={`badge ${booking.status === 'Confirmed' ? 'badge-success' : 'badge-primary'}`}>
                              {booking.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-2" style={{ gap: '12px 24px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                            <div className="d-flex align-center" style={{ gap: '6px' }}><Calendar size={14} /> {booking.date}</div>
                            <div className="d-flex align-center" style={{ gap: '6px' }}><MapPin size={14} /> {booking.venue.split(',')[0]}</div>
                            <div className="d-flex align-center" style={{ gap: '6px' }}><Users size={14} /> {booking.guests} Guests</div>
                            <div style={{ fontWeight: '700', color: 'var(--primary)' }}>Total: Rs. {booking.budget.toLocaleString()}</div>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                            <button onClick={() => handleCancelBooking(booking.id)} className="btn btn-text text-danger-btn">
                              Cancel Booking
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* VIEW 2: Bookings list */}
            {activeTab === 'bookings' && (
              <div className="animate-fade-in">
                <div className="bookings-tabs">
                  <button 
                    onClick={() => setBookingFilter('all')} 
                    className={`tab-btn ${bookingFilter === 'all' ? 'active' : ''}`}
                  >
                    All Bookings
                  </button>
                  <button 
                    onClick={() => setBookingFilter('upcoming')} 
                    className={`tab-btn ${bookingFilter === 'upcoming' ? 'active' : ''}`}
                  >
                    Upcoming Events
                  </button>
                  <button 
                    onClick={() => setBookingFilter('history')} 
                    className={`tab-btn ${bookingFilter === 'history' ? 'active' : ''}`}
                  >
                    History & Past
                  </button>
                </div>

                {getFilteredBookings().length === 0 ? (
                  <div className="card-glass text-center" style={{ padding: '48px' }}>
                    <p style={{ color: 'var(--text-muted)' }}>No bookings found in this category.</p>
                  </div>
                ) : (
                  getFilteredBookings().map(booking => (
                    <div key={booking.id} className="card-glass booking-dashboard-card" style={{ marginBottom: '16px' }}>
                      <div className="booking-card-header">
                        <div>
                          <h3>{booking.eventType}</h3>
                          <span>Booked on: {booking.dateBooked}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span className={`badge ${
                            booking.status === 'Confirmed' ? 'badge-success' : 
                            booking.status === 'Pending' ? 'badge-primary' : 
                            booking.status === 'Completed' ? 'badge-accent' : 'badge-danger'
                          }`}>
                            {booking.status}
                          </span>
                          <span className="badge badge-success" style={{ textTransform: 'none' }}>
                            💳 {booking.paymentStatus}
                          </span>
                        </div>
                      </div>

                      <div className="booking-card-details-grid">
                        <div>
                          <strong>Date:</strong>
                          <p>{booking.date}</p>
                        </div>
                        <div>
                          <strong>Venue:</strong>
                          <p title={booking.venue}>{booking.venue.split(',')[0]}</p>
                        </div>
                        <div>
                          <strong>Guests:</strong>
                          <p>{booking.guests} Pax</p>
                        </div>
                        <div>
                          <strong>Assigned Planner:</strong>
                          <p>{managers.find(m => m.id === booking.managerId)?.name || 'None Assigned'}</p>
                        </div>
                      </div>

                      <div style={{ borderTop: '1px dashed var(--border-color)', padding: '12px 0 0 0', margin: '12px 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <strong>Services Selected:</strong>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                          {booking.services.map(srvId => (
                            <span key={srvId} className="badge badge-primary" style={{ fontSize: '0.65rem', textTransform: 'none' }}>
                              {services.find(s => s.id === srvId)?.name}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="booking-card-actions">
                        <span style={{ marginRight: 'auto', alignSelf: 'center', fontWeight: '800', fontSize: '1.1rem', color: 'var(--primary)' }}>
                          Total: Rs. {booking.budget.toLocaleString()}
                        </span>
                        
                        {(booking.status === 'Pending' || booking.status === 'Confirmed') && (
                          <button 
                            onClick={() => handleCancelBooking(booking.id)} 
                            className="btn btn-outline"
                            style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
                          >
                            <XCircle size={16} /> Cancel Booking
                          </button>
                        )}

                        {booking.status === 'Completed' && !booking.review && (
                          <button onClick={() => openReviewModal(booking.id)} className="btn btn-primary">
                            <MessageSquare size={16} /> Leave Review
                          </button>
                        )}

                        {booking.review && (
                          <div style={{ background: 'var(--bg-tertiary)', padding: '8px 12px', borderRadius: 'var(--radius-sm)', display: 'flex', flexDirection: 'column', gap: '4px', maxWidth: '300px' }}>
                            <div className="rating-stars">
                              {[...Array(booking.review.rating)].map((_, i) => (
                                <Star key={i} size={12} fill="currentColor" />
                              ))}
                            </div>
                            <p style={{ fontSize: '0.75rem', fontStyle: 'italic' }}>"{booking.review.comment}"</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* VIEW 3: Saved Managers */}
            {activeTab === 'saved' && (
              <div className="animate-fade-in">
                {favoritedManagersList.length === 0 ? (
                  <div className="card-glass text-center" style={{ padding: '48px' }}>
                    <p style={{ color: 'var(--text-muted)' }}>You haven't saved any manager profiles yet.</p>
                    <button onClick={() => navigate('/managers')} className="btn btn-primary" style={{ marginTop: '16px' }}>
                      Browse Managers
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                    {favoritedManagersList.map(mgr => (
                      <ManagerCard key={mgr.id} manager={mgr} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* VIEW 4: Notifications */}
            {activeTab === 'notifs' && (
              <div className="animate-fade-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h3>System Notifications</h3>
                  <button onClick={clearNotifications} className="btn btn-text text-danger-btn">Clear Log</button>
                </div>

                {notifications.length === 0 ? (
                  <div className="card-glass text-center" style={{ padding: '48px' }}>
                    <p style={{ color: 'var(--text-muted)' }}>No new alerts or booking status reports.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {notifications.map(n => (
                      <div 
                        key={n.id} 
                        className="card-glass" 
                        style={{ padding: '16px 20px', borderLeft: '4px solid var(--primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                      >
                        <div>
                          <p style={{ fontSize: '0.9rem', fontWeight: n.read ? 'normal' : '600' }}>{n.text}</p>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{n.date}</span>
                        </div>
                        {!n.read && <span className="avatar-circle" style={{ width: '8px', height: '8px', background: 'var(--primary)', padding: 0 }} />}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Leave Review Modal */}
      {reviewModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content-wrapper animate-fade-in">
            <button onClick={() => setReviewModalOpen(false)} className="modal-close-btn">
              <X size={20} />
            </button>
            <h3 style={{ marginBottom: '16px' }}>Leave Event Review</h3>
            <form onSubmit={handleReviewSubmit}>
              <div className="form-group">
                <label className="form-label">Overall Rating (1 - 5 Stars)</label>
                <select 
                  value={ratingInput} 
                  onChange={(e) => setRatingInput(parseInt(e.target.value))} 
                  className="form-control"
                >
                  <option value="5">⭐⭐⭐⭐⭐ (Excellent)</option>
                  <option value="4">⭐⭐⭐⭐ (Very Good)</option>
                  <option value="3">⭐⭐⭐ (Average)</option>
                  <option value="2">⭐⭐ (Fair)</option>
                  <option value="1">⭐ (Poor)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Review Details</label>
                <textarea 
                  value={commentInput} 
                  onChange={(e) => setCommentInput(e.target.value)} 
                  className="form-control" 
                  rows="4" 
                  placeholder="Share details about the decoration setting, catering quality, and planner supervision..." 
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button type="button" onClick={() => setReviewModalOpen(false)} className="btn btn-outline">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
