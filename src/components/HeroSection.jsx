import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Award } from 'lucide-react';
import '../styles/components.css';

export default function HeroSection() {
  return (
    <div className="hero-wrapper">
      <div className="container hero-grid">
        {/* Left Side */}
        <motion.div 
          className="hero-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-tagline">
            <Sparkles size={16} />
            <span>Premium Event Management Services</span>
          </div>
          
          <h1 className="hero-heading">
            Plan Your Perfect <br />
            Event with <span className="text-gradient">EventHive</span>
          </h1>
          
          <p className="hero-description">
            Hire top-tier decorators, premium caterers, cinematic photographers, and skilled event planners. From fairy-tale weddings to flawless corporate galas, we coordinate it all.
          </p>
          
          <div className="hero-actions-btns">
            <Link to="/booking" className="btn btn-primary">
              Book Event Now
            </Link>
            <Link to="/services" className="btn btn-outline">
              Explore Services
            </Link>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div 
          className="hero-right"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop" 
            alt="Event Hive Celebrations" 
            className="hero-main-img"
          />
          
          {/* Floating Widget 1 */}
          <div className="hero-floating-card floating-card-1">
            <div className="floating-icon-circle">
              <Calendar size={20} />
            </div>
            <div className="floating-card-content">
              <h4>1,200+ Events</h4>
              <p>Successfully Coordinated</p>
            </div>
          </div>

          {/* Floating Widget 2 */}
          <div className="hero-floating-card floating-card-2">
            <div className="floating-icon-circle" style={{ background: 'var(--secondary-light)', color: 'var(--secondary)' }}>
              <Award size={20} />
            </div>
            <div className="floating-card-content">
              <h4>4.95 Rating</h4>
              <p>Top Rated Managers</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
