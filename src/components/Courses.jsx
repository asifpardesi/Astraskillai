import React from 'react'

const coursesData = [
  {
    id: 'Etsy',
    name: 'Etsy',
    tagline: 'Global E-Commerce & Dollar Earnings',
    icon: '🛍️',
    description: 'Sell handmade & digital products on Etsy and earn in dollars.',
    duration: '2 months',
    days: '3 classes/week (24 classes)',
    fee: 'Rs 30,000',
    popular: true,
    syllabus: '/syllabus/etsy.pdf',
    highlights: [
      'Store creation & verification in Pakistan',
      'High-profit digital products (printables, templates)',
      'Product listing SEO & keyword research',
      'Payment withdrawal setup to local banks'
    ]
  },
  {
    id: 'YouTube Automation',
    name: 'YouTube Automation',
    tagline: 'Faceless Channels & AdSense Income',
    icon: '🎬',
    description: 'Build and monetize faceless YouTube channels using AI tools.',
    duration: '2 months',
    days: '3 classes/week (24 classes)',
    fee: 'Rs 30,000',
    popular: false,
    syllabus: '/syllabus/youtube-automation.pdf',
    highlights: [
      'Profitable niche & viral topic research',
      'AI scriptwriting, voiceovers & visuals',
      'CapCut editing, Shorts & high-CTR thumbnails',
      'YouTube SEO, monetization & AdSense payout setup'
    ]
  },
  {
    id: 'Local E-commerce',
    name: 'Local E-commerce',
    tagline: 'Domestic Online Brand Building',
    icon: '📦',
    description: 'Start and grow your own online store across Pakistan.',
    duration: '2 months',
    days: '3 classes/week (24 classes)',
    fee: 'Rs 30,000',
    popular: false,
    syllabus: '/syllabus/local-ecommerce.pdf',
    highlights: [
      'Shopify store setup & conversion optimization',
      'Winning product sourcing (Lahore/Karachi markets)',
      'Meta & TikTok ads scaling strategies',
      'Cash on Delivery (TCS / Trax / Call Courier) handling'
    ]
  }
]

export default function Courses({ onSelectCourse }) {
  return (
    <section id="courses" className="section courses-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Practical, High-Income Skills</span>
          <h2 className="section-title">Our Courses</h2>
          <p className="section-desc">
            Carefully curated, 100% project-based skill tracks designed to help you start earning within weeks of completion.
          </p>
        </div>

        <div className="courses-grid">
          {coursesData.map((course) => (
            <div key={course.id} className={`course-card ${course.popular ? 'featured' : ''}`}>
              {course.popular && <div className="badge-popular">Most Popular</div>}
              
              <div className="course-card-top">
                <div className="course-icon-box">{course.icon}</div>
                <h3 className="course-title">{course.name}</h3>
                <span className="course-tagline">{course.tagline}</span>
              </div>

              <p className="course-description">{course.description}</p>

              <div className="course-details-box">
                <div className="detail-row">
                  <span className="detail-label">Duration:</span>
                  <span className="detail-value">{course.duration}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Schedule:</span>
                  <span className="detail-value">{course.days}</span>
                </div>
                <div className="detail-row fee-row">
                  <span className="detail-label">Course Fee:</span>
                  <span className="detail-fee">{course.fee}</span>
                </div>
              </div>

              <div className="course-highlights">
                <span className="highlights-title">What you'll master:</span>
                <ul>
                  {course.highlights.map((h, i) => (
                    <li key={i}>
                      <span className="check-icon">✓</span> {h}
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                type="button" 
                className="btn btn-primary btn-block course-btn"
                onClick={() => onSelectCourse(course.id)}
              >
                Enroll in {course.name}
              </button>
              <a
                href={course.syllabus}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-block course-syllabus-btn"
                style={{ marginTop: '10px', textAlign: 'center' }}
              >
                📄 Download Course Module
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

