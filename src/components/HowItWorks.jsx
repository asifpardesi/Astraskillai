import React from 'react'

const steps = [
  {
    stepNumber: '01',
    title: 'Fill the Form & Pay',
    desc: 'Select your preferred course, enter your contact details, and transfer the course fee (Rs 30,000) via JazzCash, EasyPaisa, or Bank Transfer.',
    icon: '📝'
  },
  {
    stepNumber: '02',
    title: 'Confirm Your Seat',
    desc: 'Upload your payment receipt screenshot. Our admissions coordinator will verify your transaction and WhatsApp you within 24 hours to secure your seat.',
    icon: '✅'
  },
  {
    stepNumber: '03',
    title: 'Start Learning & Earning',
    desc: 'Attend your orientation, join our private student community, and begin your step-by-step training with continuous mentor guidance.',
    icon: '🚀'
  }
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section how-it-works-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Simple 3-Step Process</span>
          <h2 className="section-title">How It Works</h2>
          <p className="section-desc">
            Getting started is fast and straightforward. Reserve your spot in minutes before the upcoming batch closes.
          </p>
        </div>

        <div className="steps-container">
          {steps.map((item, index) => (
            <div key={index} className="step-card">
              <div className="step-number-tag">{item.stepNumber}</div>
              <div className="step-icon-circle">{item.icon}</div>
              <h3 className="step-card-title">{item.title}</h3>
              <p className="step-card-desc">{item.desc}</p>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

