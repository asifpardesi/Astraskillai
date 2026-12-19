import React, { useState, useEffect } from 'react'

export default function EnrollForm({ selectedCourse, isModal = false, onCloseModal }) {
  // Configurable payment credentials (can be updated by user)
  const paymentDetails = {
    jazzcash: {
      title: 'JazzCash / Raast QR',
      tillId: '984892435',
      name: 'MUHAMMAD Shop',
      qr: '/jazzcash-qr.png'
    },
    bank: {
      bankName: 'Faysal Bank',
      title: 'Muhammad Arshad',
      accountNumber: '0149101000005477',
      iban: 'PK87FAYS0149101000005477',
      logo: '/faysal-bank-logo.png'
    },
    whatsappNumber: '923141498082' // Enter WhatsApp number with country code (92...)
  }

  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    phone: '',
    email: '',
    city: 'Bahawalpur',
    course: selectedCourse || '',
    timing: 'Morning',
    paymentMethod: 'JazzCash'
  })

  const [screenshotFile, setScreenshotFile] = useState(null)
  const [screenshotPreview, setScreenshotPreview] = useState(null)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [copiedKey, setCopiedKey] = useState('')

  // Sync selectedCourse from Course Card clicks
  useEffect(() => {
    if (selectedCourse) {
      setFormData((prev) => ({ ...prev, course: selectedCourse }))
    }
  }, [selectedCourse])

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(''), 2000)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, screenshot: 'File size should be less than 5MB' }))
        return
      }
      setScreenshotFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setScreenshotPreview(reader.result)
      }
      reader.readAsDataURL(file)
      setErrors((prev) => ({ ...prev, screenshot: null }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required'
    if (!formData.phone.trim()) {
      newErrors.phone = 'WhatsApp / Phone number is required'
    } else if (formData.phone.replace(/[^0-9]/g, '').length < 10) {
      newErrors.phone = 'Please enter a valid 11-digit mobile number'
    }
    if (!formData.course) newErrors.course = 'Please select a course'
    if (!screenshotFile && !screenshotPreview) {
      newErrors.screenshot = 'Please upload your payment receipt screenshot'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) {
      const firstError = document.querySelector('.error-text')
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setIsSubmitting(true)

    // Package payload
    const submissionRecord = {
      ...formData,
      screenshotName: screenshotFile ? screenshotFile.name : 'uploaded_receipt.png',
      screenshotData: screenshotPreview, // Base64 image
      timestamp: new Date().toISOString()
    }

    try {
      // 1. Save to local storage for persistence
      const existing = JSON.parse(localStorage.getItem('astraskill_enrollments') || '[]')
      existing.push(submissionRecord)
      localStorage.setItem('astraskill_enrollments', JSON.stringify(existing))

      // 2. Email the enrollment (with receipt) to the academy via FormSubmit
      try {
        const body = new FormData()
        body.append('_subject', `New Enrollment: ${formData.fullName} - ${formData.course}`)
        body.append('_template', 'table')
        body.append('_captcha', 'false')
        body.append('Full Name', formData.fullName)
        body.append("Father's Name", formData.fatherName || 'N/A')
        body.append('Phone', formData.phone)
        body.append('Email', formData.email || 'N/A')
        body.append('City', formData.city)
        body.append('Course', formData.course)
        body.append('Timing', formData.timing)
        body.append('Payment Method', formData.paymentMethod)
        body.append('Fee', 'Rs 30,000')
        if (screenshotFile) body.append('attachment', screenshotFile)
        await fetch('https://formsubmit.co/ajax/astraskillai@gmail.com', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body
        })
      } catch (err) {
        // Enrollment is still saved locally and can be confirmed via WhatsApp
      }

      // Simulate slight network delay for natural feel
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setIsSubmitting(false)
      setSubmitted(true)
    } catch (error) {
      console.error(error)
      setIsSubmitting(false)
      alert('There was a problem submitting. You can also confirm directly via WhatsApp.')
    }
  }

  // Generate WhatsApp confirmation message link
  const generateWhatsAppUrl = () => {
    const msg = `*New Enrollment Confirmation - AstraSkill AI*%0A` +
      `*Full Name:* ${encodeURIComponent(formData.fullName)}%0A` +
      `*Father's Name:* ${encodeURIComponent(formData.fatherName || 'N/A')}%0A` +
      `*Course:* ${encodeURIComponent(formData.course)}%0A` +
      `*Timing:* ${encodeURIComponent(formData.timing)}%0A` +
      `*Phone:* ${encodeURIComponent(formData.phone)}%0A` +
      `*City:* ${encodeURIComponent(formData.city || 'Bahawalpur')}%0A` +
      `*Payment Method:* ${encodeURIComponent(formData.paymentMethod)}%0A` +
      `*Fee Paid:* Rs 30,000%0A%0A` +
      `_I have uploaded the payment receipt on the website. Please confirm my seat!_`

    return `https://wa.me/${paymentDetails.whatsappNumber}?text=${msg}`
  }

  const formContent = (
    <div className={`enroll-wrapper ${isModal ? 'modal-enroll-wrapper' : ''}`}>
      {submitted ? (
        <div className="success-banner">
          <div className="success-icon-badge">🎉</div>
          <h3 className="success-title">Enrollment Submitted Successfully!</h3>
          <p className="success-msg">
            Thank you! We've received your enrollment. Our team will confirm your seat on WhatsApp within 24 hours.
          </p>

          <div className="success-summary-box">
            <div className="summary-row">
              <span>Student Name:</span>
              <strong>{formData.fullName}</strong>
            </div>
            <div className="summary-row">
              <span>Enrolled Course:</span>
              <strong>{formData.course}</strong>
            </div>
            <div className="summary-row">
              <span>Preferred Timing:</span>
              <strong>{formData.timing}</strong>
            </div>
            <div className="summary-row">
              <span>Payment Method:</span>
              <strong>{formData.paymentMethod} (Rs 30,000)</strong>
            </div>
          </div>

          <div className="success-actions">
            <a 
              href={generateWhatsAppUrl()} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-whatsapp btn-lg"
            >
              <span className="wa-icon">💬</span> Confirm on WhatsApp Now
            </a>

            {isModal && onCloseModal && (
              <button 
                type="button" 
                className="btn btn-outline"
                onClick={onCloseModal}
              >
                Close Window
              </button>
            )}

            <button 
              type="button" 
              className="btn btn-outline" 
              onClick={() => {
                setSubmitted(false)
                setScreenshotPreview(null)
                setScreenshotFile(null)
              }}
            >
              Submit Another Enrollment
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="enroll-form" noValidate>
              
              {/* STUDENT PERSONAL DETAILS */}
              <div className="form-group-title">
                <span className="group-number">1</span>
                <h3>Student Information</h3>
              </div>

              <div className="form-grid">
                <div className="input-group">
                  <label htmlFor="fullName">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Muhammad Ahmad"
                    className={errors.fullName ? 'has-error' : ''}
                  />
                  {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="fatherName">Father's Name</label>
                  <input
                    type="text"
                    id="fatherName"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleInputChange}
                    placeholder="e.g. Tariq Mehmood"
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="phone">
                    WhatsApp / Phone Number <span className="req">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="0300-1234567"
                    className={errors.phone ? 'has-error' : ''}
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="youremail@gmail.com"
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Bahawalpur"
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="course">
                    Select Course <span className="req">*</span>
                  </label>
                  <select
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    className={errors.course ? 'has-error' : ''}
                  >
                    <option value="">-- Choose Your Course --</option>
                    <option value="Etsy">Etsy (2 Months • Rs 30,000)</option>
                    <option value="YouTube Automation">YouTube Automation (2 Months • Rs 30,000)</option>
                    <option value="Local E-commerce">Local E-commerce (2 Months • Rs 30,000)</option>
                  </select>
                  {errors.course && <span className="error-text">{errors.course}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="timing">Preferred Timing</label>
                  <select
                    id="timing"
                    name="timing"
                    value={formData.timing}
                    onChange={handleInputChange}
                  >
                    <option value="Morning">Morning Batch (10:00 AM - 12:00 PM)</option>
                    <option value="Evening">Evening Batch (04:00 PM - 06:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* PAYMENT INSTRUCTIONS BLOCK */}
              <div className="payment-instructions-card">
                <div className="form-group-title">
                  <span className="group-number">2</span>
                  <h3>Fee Payment (Rs 30,000)</h3>
                </div>

                <p className="payment-intro-text">
                  Please deposit the registration fee of <strong>Rs 30,000</strong> using any of our authorized payment channels below:
                </p>

                <div className="payment-channels-grid">
                  {/* JazzCash QR Box */}
                  <div className="payment-option-box">
                    <div className="channel-header">
                      <span className="channel-badge jz-badge">JazzCash QR</span>
                      <button 
                        type="button" 
                        className="copy-btn"
                        onClick={() => copyToClipboard(paymentDetails.jazzcash.tillId, 'jz')}
                      >
                        {copiedKey === 'jz' ? 'Copied ✓' : 'Copy Till ID'}
                      </button>
                    </div>
                    <img
                      src={paymentDetails.jazzcash.qr}
                      alt="JazzCash QR code - scan to pay"
                      style={{ width: '100%', maxWidth: '260px', display: 'block', margin: '8px auto', borderRadius: '12px' }}
                    />
                    <div className="channel-number">Till ID: {paymentDetails.jazzcash.tillId}</div>
                    <div className="channel-title">Account: <strong>{paymentDetails.jazzcash.name}</strong></div>
                    <div className="channel-sub">Or dial <code>*786*10#</code> and enter the Till ID</div>
                    <a
                      href={paymentDetails.jazzcash.qr}
                      download="AstraSkillAI-JazzCash-QR.png"
                      className="copy-btn"
                      style={{ display: 'inline-block', marginTop: '8px', textDecoration: 'none' }}
                    >
                      ⬇ Download QR
                    </a>
                  </div>

                  {/* Bank Transfer Box */}
                  <div className="payment-option-box">
                    <div className="channel-header">
                      <span className="channel-badge bank-badge">Bank Transfer</span>
                      <button 
                        type="button" 
                        className="copy-btn"
                        onClick={() => copyToClipboard(paymentDetails.bank.accountNumber, 'bank')}
                      >
                        {copiedKey === 'bank' ? 'Copied ✓' : 'Copy Account No.'}
                      </button>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '8px 0' }}>
                      <img
                        src={paymentDetails.bank.logo}
                        alt="Faysal Bank logo"
                        style={{ height: '72px', background: '#fff', borderRadius: '8px' }}
                        onError={(e) => { e.currentTarget.style.display = 'none' }}
                      />
                      <strong style={{ fontSize: '1.05rem' }}>{paymentDetails.bank.bankName}</strong>
                    </div>
                    <div className="channel-title">Account Title: <strong>{paymentDetails.bank.title}</strong></div>
                    <div className="channel-number">{paymentDetails.bank.accountNumber}</div>
                    <div className="channel-sub">IBAN: <code>{paymentDetails.bank.iban}</code></div>
                    <button
                      type="button"
                      className="copy-btn"
                      style={{ marginTop: '8px' }}
                      onClick={() => copyToClipboard(paymentDetails.bank.iban, 'iban')}
                    >
                      {copiedKey === 'iban' ? 'Copied ✓' : 'Copy IBAN'}
                    </button>
                  </div>
                </div>

                {/* PAYMENT METHOD & SCREENSHOT VERIFICATION */}
                <div className="verification-grid">
                  <div className="input-group">
                    <label htmlFor="paymentMethod">
                      Payment Method Used <span className="req">*</span>
                    </label>
                    <select
                      id="paymentMethod"
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleInputChange}
                    >
                      <option value="JazzCash">JazzCash</option>
                      <option value="Bank Transfer">Bank Transfer (Faysal Bank)</option>
                    </select>
                  </div>

                  <div className="input-group">
                    <label htmlFor="screenshot">
                      Upload Payment Screenshot <span className="req">*</span>
                    </label>
                    <div className={`file-upload-dropzone ${errors.screenshot ? 'has-error' : ''}`}>
                      <input
                        type="file"
                        id="screenshot"
                        accept="image/*,.pdf"
                        onChange={handleFileChange}
                      />
                      {screenshotPreview ? (
                        <div className="preview-container">
                          <img src={screenshotPreview} alt="Receipt preview" className="receipt-preview-img" />
                          <span className="file-name-label">✓ {screenshotFile?.name || 'Receipt selected'}</span>
                          <span className="change-file-text">Click to change</span>
                        </div>
                      ) : (
                        <div className="upload-prompt">
                          <span className="upload-icon">📁</span>
                          <span>Click or drag your receipt screenshot here</span>
                          <span className="upload-hint">PNG, JPG, or PDF up to 5MB</span>
                        </div>
                      )}
                    </div>
                    {errors.screenshot && <span className="error-text">{errors.screenshot}</span>}
                  </div>
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <div className="form-submit-row">
                <button 
                  type="submit" 
                  className="btn btn-primary btn-block btn-lg submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="btn-loading">
                      <span className="spinner"></span> Submitting Enrollment...
                    </span>
                  ) : (
                    'Submit & Confirm Enrollment →'
                  )}
                </button>
                <p className="privacy-guarantee">
                  🔒 Your information is safe. We will never share your personal or contact details.
                </p>
              </div>

            </form>
          )}
        </div>
  )

  if (isModal) {
    return (
      <div className="modal-inner-container">
        <div className="modal-header-block">
          <span className="section-subtitle">Reserve Your Spot</span>
          <h2 className="modal-main-title">Enroll Now — Limited Seats</h2>
          <p className="modal-main-desc">Fill in your information and complete the fee deposit to guarantee your seat.</p>
        </div>
        {formContent}
      </div>
    )
  }

  return (
    <section id="enroll" className="section enroll-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Batch Starting Soon</span>
          <h2 className="section-title">Enroll Now — Limited Seats</h2>
          <p className="section-desc">
            Complete the short registration form below and transfer your fee to lock your seat in the Winter Batch.
          </p>
        </div>
        {formContent}
      </div>
    </section>
  )
}

