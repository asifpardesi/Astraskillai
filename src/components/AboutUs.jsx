import React from 'react'

export default function AboutUs({ onOpenEnroll }) {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        
        <div className="about-grid">
          {/* Left Column: Visual Card with 5+ Years Experience Badge */}
          <div className="about-visual-col">
            <div className="about-image-card">
              <img 
                src="/logo.jpg" 
                alt="AstraSkill AI Training Institute" 
                className="about-brand-img"
              />
              <div className="experience-floating-badge">
                <span className="badge-big-number">5+</span>
                <div className="badge-text-group">
                  <strong>Years of Experience</strong>
                  <span>Practical Skills Training</span>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="about-stats-row">
              <div className="stat-box">
                <span className="stat-num">5+</span>
                <span className="stat-label">Years Mentoring</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">1,200+</span>
                <span className="stat-label">Students Trained</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">100%</span>
                <span className="stat-label">Practical Projects</span>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Mission */}
          <div className="about-content-col">
            <span className="section-subtitle">Who We Are</span>
            <h2 className="about-title">
              Empowering Bahawalpur with <span className="text-gradient">5+ Years</span> of Practical Digital Mastery
            </h2>

            <p className="about-lead">
              Founded with a clear mission to bridge the technology gap in South Punjab, <strong>AstraSkill AI</strong> has spent over five years transforming eager learners into high-earning freelancers, brand owners, and digital consultants.
            </p>

            <p className="about-body-text">
              We operate right here in <strong>Goheer Town, Bahawalpur</strong>. Unlike traditional academies that teach outdated slide presentations, our curriculum is 100% project-driven. Every student builds live stores, sets up real AI automations, and learns battle-tested strategies to earn in US Dollars and PKR from day one.
            </p>

            <div className="about-pillars">
              <div className="pillar-item">
                <div className="pillar-icon">🎯</div>
                <div>
                  <h4>Battle-Tested 5-Year Curriculum</h4>
                  <p>Refined over half a decade to teach only what clients and modern marketplaces pay for today.</p>
                </div>
              </div>

              <div className="pillar-item">
                <div className="pillar-icon">🏡</div>
                <div>
                  <h4>Local Campus &amp; Friendly Mentors</h4>
                  <p>A welcoming, distraction-free environment in Goheer Town suited for college students, job-seekers, and housewives.</p>
                </div>
              </div>

              <div className="pillar-item">
                <div className="pillar-icon">💼</div>
                <div>
                  <h4>Post-Training Earning Support</h4>
                  <p>We don't leave you after class ends. Enjoy lifetime alumni access, client acquisition tips, and troubleshooting support.</p>
                </div>
              </div>
            </div>

            <div className="about-action">
              <button 
                type="button" 
                className="btn btn-primary btn-lg"
                onClick={() => onOpenEnroll()}
              >
                Enroll in Winter Batch <span>→</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

