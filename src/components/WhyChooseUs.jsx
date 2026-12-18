import React from 'react'

const reasons = [
  {
    icon: '🛠️',
    title: 'Hands-on Practical Training',
    desc: 'No endless theories or slide decks. You build real stores, configure live automation workflows, and run actual ad campaigns during class.'
  },
  {
    icon: '👥',
    title: 'Small Batches & Personal Attention',
    desc: 'Limited students per batch so our trainers can sit with you, review your progress individually, and solve your bottlenecks immediately.'
  },
  {
    icon: '📜',
    title: 'Certificate on Completion',
    desc: 'Earn a recognized credential from AstraSkill AI validating your practical competencies to clients and employers locally and worldwide.'
  },
  {
    icon: '🌟',
    title: 'Beginner-Friendly',
    desc: 'No coding or prior technical background needed. Thoughtfully structured for school & college students, job-seekers, and housewives.'
  }
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section why-us-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Your Success is Our Priority</span>
          <h2 className="section-title">Why Choose AstraSkill AI?</h2>
          <p className="section-desc">
            We don't just teach courses — we mentor you to build sustainable, real-world income streams from home.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((item, idx) => (
            <div key={idx} className="why-card">
              <div className="why-icon-bubble">{item.icon}</div>
              <h3 className="why-card-title">{item.title}</h3>
              <p className="why-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Location guarantee box */}
        <div className="location-callout">
          <div className="callout-content">
            <span className="callout-icon">📍</span>
            <div>
              <h4>Physical On-Campus Classes in Bahawalpur</h4>
              <p>Located conveniently on Main Street, Goheer Town, Bahawalpur. High-speed internet and air-conditioned lab setup.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

