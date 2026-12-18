import React from 'react'

export default function Hero({ onNavigate, onOpenEnroll }) {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        {/* Trust badge */}
        <div className="trust-badge">
          <span className="pulse-dot"></span>
          <span>Admissions Open — Winter Batch</span>
        </div>

        <h1 className="hero-title">
          Learn In-Demand Online Skills &amp; <span className="text-gradient">Start Earning From Home</span>
        </h1>

        <p className="hero-subtitle">
          Master high-income digital skills with personalized, hands-on training in Goheer Town, Bahawalpur. 
          Designed for students, college youth &amp; housewives ready to achieve financial independence.
        </p>

        <div className="hero-actions">
          <button 
            type="button" 
            className="btn btn-primary btn-lg" 
            onClick={() => onOpenEnroll ? onOpenEnroll() : onNavigate('enroll')}
          >
            Enroll Now <span>→</span>
          </button>
          <button 
            type="button" 
            className="btn btn-outline btn-lg" 
            onClick={() => onNavigate('courses')}
          >
            View Courses
          </button>
        </div>

        {/* Quick Highlights / Proof points */}
        <div className="hero-features-bar">
          <div className="feature-item">
            <span className="feature-icon">📍</span>
            <span>Goheer Town, Bahawalpur</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⏱️</span>
            <span>2 Months Fast-Track</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💼</span>
            <span>Hands-on Practical Training</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📜</span>
            <span>Official Completion Certificate</span>
          </div>
        </div>
      </div>
    </section>
  )
}

