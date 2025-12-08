// frontend/src/components/CollegeDetailModal.jsx
import React, { useEffect } from 'react';
import './CollegeDetailModal.css';

const CollegeDetailModal = ({ college, onClose }) => {
  useEffect(() => {
    // Prevent background scrolling when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!college) return null;

  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="modal-header">
          <div className="header-top">
            <h2 className="college-title">{college.name}</h2>
            <button className="close-button" onClick={onClose}>
              &times;
            </button>
          </div>
          
          <div className="college-subtitle">
            <span className="college-location">
              📍 {college.district}, {college.state}
            </span>
            <span className="college-category">{college.category}</span>
            <span className="college-type">{college.institutionType}</span>
          </div>
        </div>

        <div className="modal-body">
          
          {/* Basic Info Row */}
          <div className="basic-info-row">
            <div className="info-item">
              <div className="info-label">Established</div>
              <div className="info-value">{college.establishedYear || 'N/A'}</div>
            </div>
            
            <div className="info-item">
              <div className="info-label">Medium</div>
              <div className="info-value">{college.medium || 'English'}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Admission Exam</div>
              <div className="info-value">{college.primaryAdmissionExam || 'N/A'}</div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="content-grid">
            
            {/* Left Column - Academics */}
            <div className="content-column">
              <div className="section">
                <h3 className="section-title">Programs Offered</h3>
                <div className="programs-list">
                  {(college.programs || []).map((program, index) => (
                    <div key={index} className="program-item">
                      <span className="program-icon">📚</span>
                      <span className="program-text">{program}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section">
                <h3 className="section-title">Courses Available</h3>
                <div className="courses-container">
                  {(college.coursesOffered || []).map((course, index) => (
                    <span key={index} className="course-tag">
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cutoffs Section */}
              {college.cutoffs && Object.keys(college.cutoffs).length > 0 && (
                <div className="section">
                  <h3 className="section-title">Approximate Cutoffs</h3>
                  <div className="cutoffs-list">
                    {Object.entries(college.cutoffs).map(([program, cutoff]) => (
                      <div key={program} className="cutoff-item">
                        <div className="cutoff-program">{program}</div>
                        <div className="cutoff-bar-container">
                          <div 
                            className="cutoff-bar"
                            style={{ width: `${Math.min(100, cutoff)}%` }}
                          ></div>
                          <span className="cutoff-percentage">{cutoff}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Facilities & Location */}
            <div className="content-column">
              <div className="section">
                <h3 className="section-title">Campus Facilities</h3>
                <div className="facilities-list">
                  {(college.facilities || []).map((facility, index) => (
                    <div key={index} className="facility-item">
                      <span className="facility-icon">
                        {facility.includes('Hostel') ? '🏠' : 
                         facility.includes('Library') ? '📚' :
                         facility.includes('Sports') ? '⚽' :
                         facility.includes('Lab') ? '🔬' :
                         facility.includes('Cafeteria') ? '🍽️' :
                         facility.includes('Medical') ? '🏥' :
                         facility.includes('Transport') ? '🚌' :
                         facility.includes('Wi-Fi') ? '📡' : '✅'}
                      </span>
                      <span className="facility-text">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section">
                <h3 className="section-title">Location</h3>
                <div className="location-card">
                  <div className="location-address">
                    <span className="location-icon">📍</span>
                    <p>{college.address || `${college.district}, ${college.state}`}</p>
                  </div>
                  <button className="view-map-btn">
                    View on Map
                  </button>
                </div>
              </div>

              <div className="section">
                <h3 className="section-title">Additional Information</h3>
                <div className="info-grid">
                  <div className="info-row">
                    <span className="info-label">Location Type:</span>
                    <span className="info-text">{college.locationType}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Reviews:</span>
                    <span className="info-text">{college.reviewCount || 120}+ reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-primary">
            Apply Now
          </button>
          <button className="btn btn-outline">
            Add to Favorites
          </button>
        </div>
      </div>
    </div>
  );
};

export default CollegeDetailModal;