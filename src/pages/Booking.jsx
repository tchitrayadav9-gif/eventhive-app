import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { 
  Calendar, Check, User, Phone, Mail, MapPin, 
  Users, Landmark, ClipboardList, Gift, ShieldCheck, 
  ArrowRight, ArrowLeft, QrCode
} from 'lucide-react';
import '../styles/index.css';

export default function Booking() {
  const { addBooking, services, managers } = useBookings();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Step state
  const [step, setStep] = useState(1);

  // Form Fields
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    eventType: 'Wedding & Reception',
    date: '',
    venue: '',
    guests: 100,
    budget: '',
    servicesSelected: [],
    managerId: ''
  });

  // Voucher state
  const [voucherCode, setVoucherCode] = useState('');
  const [voucherApplied, setVoucherApplied] = useState(false);
  const [voucherError, setVoucherError] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  // Payment status simulator
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);

  // Pre-fill inputs from URL search queries
  useEffect(() => {
    if (user) {
      setFormData(prev => ({ ...prev, name: user.name, email: user.email }));
    }

    const typeQuery = searchParams.get('type');
    const serviceQuery = searchParams.get('service');
    const managerQuery = searchParams.get('manager');

    if (typeQuery) {
      setFormData(prev => ({ ...prev, eventType: typeQuery }));
    }
    if (serviceQuery) {
      setFormData(prev => ({ 
        ...prev, 
        servicesSelected: prev.servicesSelected.includes(serviceQuery) 
          ? prev.servicesSelected 
          : [...prev.servicesSelected, serviceQuery]
      }));
    }
    if (managerQuery) {
      setFormData(prev => ({ ...prev, managerId: managerQuery }));
    }
  }, [searchParams, user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (serviceId) => {
    setFormData(prev => {
      const selected = prev.servicesSelected.includes(serviceId)
        ? prev.servicesSelected.filter(id => id !== serviceId)
        : [...prev.servicesSelected, serviceId];
      return { ...prev, servicesSelected: selected };
    });
  };

  // Estimate total cost
  const calculateTotal = () => {
    let total = 0;
    formData.servicesSelected.forEach(srvId => {
      const service = services.find(s => s.id === srvId);
      if (service) {
        if (service.unit === 'guest') {
          total += service.price * formData.guests;
        } else {
          total += service.price;
        }
      }
    });
    
    // Add manager fee if selected
    if (formData.managerId) {
      total += 15000; // standard manager booking fee
    }

    return Math.max(0, total - discountAmount);
  };

  const applyVoucher = () => {
    if (voucherCode.toUpperCase() === 'FIRST50') {
      setVoucherApplied(true);
      setDiscountAmount(500);
      setVoucherError('');
    } else {
      setVoucherError('Invalid or expired voucher code');
    }
  };

  const handleNextStep = () => {
    // Basic validation
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.venue) {
        alert('Please fill out all contact and event venue details.');
        return;
      }
    }
    if (step === 2) {
      if (formData.servicesSelected.length === 0) {
        alert('Please select at least one celebration service.');
        return;
      }
    }
    if (step === 3) {
      if (!formData.managerId) {
        alert('Please select a dedicated event coordinator.');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  // Payment scanner simulation
  const handleProceedPayment = () => {
    setProcessingPayment(true);
    setTimeout(() => {
      setProcessingPayment(false);
      setPaymentSuccess(true);
      
      // Save booking in Context/LocalStorage
      const finalBooking = addBooking({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        eventType: formData.eventType,
        date: formData.date,
        venue: formData.venue,
        guests: parseInt(formData.guests),
        services: formData.servicesSelected,
        managerId: formData.managerId,
        budget: calculateTotal(),
        paymentStatus: 'Paid'
      });

      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }, 2000);
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 className="section-title">Event Booking Desk</h2>
        <p className="section-subtitle">Coordinate your catering, decorators, sound crew, and planner in one single session.</p>

        {/* Step Indicator */}
        <div className="booking-steps-nav">
          <div className={`step-node ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <div className="step-circle">{step > 1 ? <Check size={18} /> : '1'}</div>
            <span className="step-label">Occasion</span>
          </div>
          <div className={`step-node ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            <div className="step-circle">{step > 2 ? <Check size={18} /> : '2'}</div>
            <span className="step-label">Services</span>
          </div>
          <div className={`step-node ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>
            <div className="step-circle">{step > 3 ? <Check size={18} /> : '3'}</div>
            <span className="step-label">Planner</span>
          </div>
          <div className={`step-node ${step >= 4 ? 'active' : ''} ${paymentSuccess ? 'completed' : ''}`}>
            <div className="step-circle">{paymentSuccess ? <Check size={18} /> : '4'}</div>
            <span className="step-label">Checkout</span>
          </div>
        </div>

        <div className="card-glass" style={{ padding: '36px' }}>
          {/* STEP 1: Details */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h3 style={{ marginBottom: '24px', display: 'flex', alignCenter: 'center', gap: '8px' }}>
                <ClipboardList size={22} className="text-gradient" /> Step 1: Occasion Details
              </h3>
              
              <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label"><User size={14} /> Full Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    className="form-control" 
                    placeholder="John Doe" 
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label"><Phone size={14} /> Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleInputChange} 
                    className="form-control" 
                    placeholder="98765-XXXXX" 
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label"><Mail size={14} /> Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    className="form-control" 
                    placeholder="john@example.com" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><ClipboardList size={14} /> Event Type</label>
                  <select 
                    name="eventType" 
                    value={formData.eventType} 
                    onChange={handleInputChange} 
                    className="form-control"
                  >
                    <option value="Wedding & Reception">Wedding & Reception</option>
                    <option value="Birthday Celebrations">Birthday Celebrations</option>
                    <option value="Corporate Seminars & Galas">Corporate Seminars & Galas</option>
                    <option value="Anniversary Dinners">Anniversary Dinners</option>
                    <option value="Baby Showers">Baby Showers</option>
                    <option value="Proposal & Engagements">Proposal & Engagements</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3" style={{ gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label"><Calendar size={14} /> Date</label>
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleInputChange} 
                    className="form-control" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><Users size={14} /> Guest Count</label>
                  <input 
                    type="number" 
                    name="guests" 
                    value={formData.guests} 
                    onChange={handleInputChange} 
                    className="form-control" 
                    min="1" 
                    max="10000" 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><Landmark size={14} /> Est. Budget (Rs)</label>
                  <input 
                    type="number" 
                    name="budget" 
                    value={formData.budget} 
                    onChange={handleInputChange} 
                    className="form-control" 
                    placeholder="e.g. 5,00,000" 
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label"><MapPin size={14} /> Venue Address</label>
                <input 
                  type="text" 
                  name="venue" 
                  value={formData.venue} 
                  onChange={handleInputChange} 
                  className="form-control" 
                  placeholder="Grand Banquets, Hyderabad" 
                  required 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button onClick={handleNextStep} className="btn btn-primary">
                  Select Services <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Services checklist */}
          {step === 2 && (
            <div className="animate-fade-in">
              <h3 style={{ marginBottom: '12px' }}>Step 2: Choose Services & Staff</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
                Select decoration, food crew, photographers, and cleaning workers as per event need.
              </p>

              <div className="services-selection-grid">
                {services.map(service => {
                  const isChecked = formData.servicesSelected.includes(service.id);
                  return (
                    <div 
                      key={service.id} 
                      onClick={() => handleServiceToggle(service.id)}
                      className={`service-select-card ${isChecked ? 'selected' : ''}`}
                    >
                      <input 
                        type="checkbox" 
                        checked={isChecked} 
                        onChange={() => {}} // handled by parent onClick
                      />
                      <div className="service-select-info">
                        <h4>{service.name}</h4>
                        <p>{service.description}</p>
                        <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '700' }}>
                          Rs. {service.price.toLocaleString()} / {service.unit}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
                <button onClick={handlePrevStep} className="btn btn-outline">
                  <ArrowLeft size={16} /> Back
                </button>
                <button onClick={handleNextStep} className="btn btn-primary">
                  Choose Planner <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Planner */}
          {step === 3 && (
            <div className="animate-fade-in">
              <h3 style={{ marginBottom: '12px' }}>Step 3: Hire Dedicated Event Planner</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
                Assign a professional event coordinator. Planners oversee staff shifts, decoration alignment, and buffet timing.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {managers.map(mgr => (
                  <label 
                    key={mgr.id} 
                    className={`service-select-card ${formData.managerId === mgr.id ? 'selected' : ''}`}
                    style={{ alignItems: 'center', cursor: 'pointer' }}
                  >
                    <input 
                      type="radio" 
                      name="managerId" 
                      value={mgr.id} 
                      checked={formData.managerId === mgr.id}
                      onChange={handleInputChange} 
                      style={{ accentColor: 'var(--primary)' }}
                    />
                    <img 
                      src={mgr.image} 
                      alt={mgr.name} 
                      style={{ width: '56px', height: '56px', borderRadius: 'var(--radius-full)', objectFit: 'cover', objectPosition: 'top' }} 
                    />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: 0 }}>{mgr.name}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{mgr.specialization}</p>
                      <span style={{ fontSize: '0.75rem' }}>{mgr.experience} years experience &middot; Rating ⭐ {mgr.rating}</span>
                    </div>
                    <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--primary)' }}>
                      Rs. 15,000 Fee
                    </span>
                  </label>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
                <button onClick={handlePrevStep} className="btn btn-outline">
                  <ArrowLeft size={16} /> Back
                </button>
                <button onClick={handleNextStep} className="btn btn-primary">
                  Review & Checkout <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Checkout & Payment */}
          {step === 4 && (
            <div className="animate-fade-in">
              {!paymentSuccess ? (
                <div>
                  <h3 style={{ marginBottom: '24px' }}>Step 4: Booking Summary & Payment</h3>

                  {/* Summary Grid */}
                  <div style={{ background: 'var(--bg-tertiary)', padding: '24px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
                    <h4 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '12px', fontSize: '1rem' }}>
                      Occasion: {formData.eventType}
                    </h4>
                    
                    <div className="grid grid-cols-2" style={{ gap: '12px 24px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <div><strong>Host:</strong> {formData.name}</div>
                      <div><strong>Phone:</strong> {formData.phone}</div>
                      <div><strong>Date:</strong> {formData.date}</div>
                      <div><strong>Guests:</strong> {formData.guests} Guests</div>
                      <div style={{ gridColumn: 'span 2' }}><strong>Venue:</strong> {formData.venue}</div>
                    </div>

                    <div style={{ marginTop: '20px', borderTop: '1px dashed var(--border-color)', paddingTop: '16px' }}>
                      <strong>Services Selected:</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                        {formData.servicesSelected.map(srvId => {
                          const srv = services.find(s => s.id === srvId);
                          return srv ? (
                            <span key={srvId} className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                              {srv.name}
                            </span>
                          ) : null;
                        })}
                        {formData.managerId && (
                          <span className="badge badge-secondary" style={{ fontSize: '0.7rem' }}>
                            Planner: {managers.find(m => m.id === formData.managerId)?.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Voucher Redemption */}
                  <div className="form-group" style={{ background: 'var(--accent-light)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
                    <label className="form-label" style={{ color: 'var(--accent-hover)' }}>
                      <Gift size={16} /> Have a Gift Voucher?
                    </label>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                      <input 
                        type="text" 
                        placeholder="Enter coupon code (e.g. FIRST50)" 
                        value={voucherCode}
                        onChange={(e) => setVoucherCode(e.target.value)}
                        className="form-control"
                        style={{ background: 'var(--bg-secondary)', textTransform: 'uppercase' }}
                        disabled={voucherApplied}
                      />
                      <button 
                        type="button" 
                        onClick={applyVoucher}
                        className="btn btn-accent" 
                        style={{ padding: '0 20px' }}
                        disabled={voucherApplied}
                      >
                        {voucherApplied ? 'Applied' : 'Redeem'}
                      </button>
                    </div>
                    {voucherApplied && (
                      <p style={{ color: 'var(--success)', fontSize: '0.8rem', fontWeight: '600', marginTop: '6px' }}>
                        Success! Rs. 500 Gift Voucher discount applied to your billing.
                      </p>
                    )}
                    {voucherError && (
                      <p style={{ color: 'var(--danger)', fontSize: '0.8rem', fontWeight: '600', marginTop: '6px' }}>
                        {voucherError}
                      </p>
                    )}
                  </div>

                  {/* Checkout & QR */}
                  <div className="payment-simulation-container">
                    <div style={{ width: '100%', borderTop: '1px solid var(--border-color)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                      <span style={{ fontSize: '1.2rem', fontWeight: '700' }}>Amount to Pay:</span>
                      <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--primary)' }}>
                        Rs. {calculateTotal().toLocaleString()}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                      To complete booking, scan the code below using any UPI app (GPay, PhonePe, Paytm).
                    </p>

                    <div className="qr-code-wrapper">
                      {/* Simple placeholder QR icon or Cloudinary QR from original code */}
                      <img 
                        src="https://res.cloudinary.com/dcjeymqss/image/upload/v1763962790/WhatsApp_Image_2025-11-24_at_11.08.47_AM_ar7wtk.jpg" 
                        alt="EventHive Payment QR Code" 
                        className="qr-code-image"
                        onError={(e) => {
                          // fallback if URL fails
                          e.target.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=eventhive@ybl%26am=1000";
                        }}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '16px', marginTop: '24px', width: '100%' }}>
                      <button onClick={handlePrevStep} className="btn btn-outline" style={{ flex: 1 }} disabled={processingPayment}>
                        <ArrowLeft size={16} /> Back
                      </button>
                      <button 
                        onClick={handleProceedPayment} 
                        className="btn btn-primary" 
                        style={{ flex: 2 }}
                        disabled={processingPayment}
                      >
                        {processingPayment ? 'Confirming Transaction...' : 'Simulate Scan / Confirm Book'}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="payment-success-splash">
                  <div className="success-icon-badge">
                    <ShieldCheck size={36} />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', color: 'var(--success)' }}>Transaction Successful!</h3>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>
                    Thank you! Your event booking is registered under EventHive. Redirecting you to your bookings dashboard...
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
