import React from 'react'

export default function Footer({ onOpenEnroll }) {
  const whatsappNumber = '923141498082' // Update with real WhatsApp
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hi%20AstraSkill%20AI,%20I%20have%20an%20inquiry%20regarding%20courses.`

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        
        {/* Column 1: Brand & Bio */}
        <div className="footer-col brand-col">
          <div className="footer-logo-wrapper">
            <img 
              src="/logo.jpg" 
              alt="AstraSkill AI Logo" 
              className="footer-logo-img"
            />
          </div>
          <p className="footer-bio">
            Bahawalpur’s premier digital skills academy. With 5+ years of practical mentoring experience, we equip the next generation of freelancers, entrepreneurs, and remote workers with high-earning abilities.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col links-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#about">About Us</a></li>
            <li><a href="#courses">Our Courses</a></li>
            <li><a href="#why-us">Why Choose Us</a></li>
            <li><a href="#how-it-works">Admission Process</a></li>
            <li>
              <button 
                type="button" 
                className="footer-enroll-btn"
                onClick={() => onOpenEnroll && onOpenEnroll()}
              >
                Enroll Online (Popup)
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Details */}
        <div className="footer-col contact-col">
          <h4 className="footer-heading">Contact &amp; Campus</h4>
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <span>Main Street, Goheer Town, Bahawalpur, Punjab, Pakistan</span>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📱</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="footer-wa-link">
              +92 314 1498082 (WhatsApp &amp; Calls)
            </a>
          </div>
          <div className="contact-item">
            <span className="contact-icon">🌐</span>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-fb-link">
              facebook.com/AstraSkillAI
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>© {new Date().getFullYear()} AstraSkill AI. All rights reserved.</p>
          <p className="city-tag">Proudly training in Bahawalpur, Pakistan 🇵🇰</p>
        </div>
      </div>
    </footer>
  )
}

