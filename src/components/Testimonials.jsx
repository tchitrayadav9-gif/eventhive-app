import React from 'react';
import { Star, Quote } from 'lucide-react';
import '../styles/components.css';

const REVIEWS = [
  {
    id: 1,
    name: 'Ananya Deshmukh',
    role: 'Bride',
    event: 'Wedding & Reception',
    comment: 'EventHive made my wedding absolute perfection! Aryan Sharma coordinated everything, and the stage decorations were stunning. Highly recommend this service!',
    rating: 5,
    avatar: 'A'
  },
  {
    id: 2,
    name: 'Karthik Rao',
    role: 'Marketing Lead, TechCorp',
    event: 'Corporate Annual Gala',
    comment: 'Professional, punctual, and absolutely top-notch catering! Vikram Malhotra handles corporate crowds with incredible ease. Will definitely book again.',
    rating: 5,
    avatar: 'K'
  },
  {
    id: 3,
    name: 'Rohit & Shweta',
    role: 'Parents',
    event: '1st Birthday Party',
    comment: 'Priya Kapoor was amazing for our baby boy’s first birthday party. The kids loved the theme decoration and the dessert bar was a massive hit!',
    rating: 5,
    avatar: 'R'
  }
];

export default function Testimonials() {
  return (
    <section className="section" style={{ background: 'var(--bg-tertiary)' }}>
      <div className="container">
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-subtitle">Real feedback from clients who planned their milestone celebrations with EventHive.</p>

        <div className="grid grid-cols-3" style={{ gap: '30px' }}>
          {REVIEWS.map((review) => (
            <div key={review.id} className="card-glass" style={{ padding: '32px' }}>
              {/* Quote Mark */}
              <Quote size={40} className="text-gradient" style={{ opacity: 0.15, position: 'absolute', top: '24px', right: '24px' }} />
              
              {/* Rating */}
              <div className="rating-stars" style={{ marginBottom: '16px' }}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              {/* Review Text */}
              <p className="card-desc" style={{ fontStyle: 'italic', fontSize: '0.95rem', lineHeight: '1.6' }}>
                "{review.comment}"
              </p>

              {/* Client Profile */}
              <div className="d-flex align-center" style={{ gap: '12px', marginTop: '24px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                <div className="avatar-circle" style={{ width: '40px', height: '40px', fontSize: '1.1rem' }}>
                  {review.avatar}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '700' }}>{review.name}</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{review.role} &middot; {review.event}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
