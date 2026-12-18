import React, { useEffect } from 'react'
import EnrollForm from './EnrollForm'

export default function EnrollModal({ isOpen, onClose, selectedCourse, onCourseChange }) {
  // Lock background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Modal Close Button */}
        <button 
          type="button" 
          className="modal-close-btn" 
          onClick={onClose} 
          aria-label="Close enrollment form"
        >
          ✕
        </button>

        {/* Modal Content */}
        <div className="modal-content-scroll">
          <EnrollForm 
            selectedCourse={selectedCourse} 
            isModal={true} 
            onCloseModal={onClose} 
          />
        </div>
      </div>
    </div>
  )
}

