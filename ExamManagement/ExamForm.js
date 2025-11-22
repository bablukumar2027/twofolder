import React, { useState } from 'react';
import './ExamForm.css';

const API_BASE_URL = 'http://localhost:8000/api';

const ExamCreationForm = ({ onExamSaved }) => {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    type: 'defence',
    category: 'government',
    examDate: '',
    lastRegistrationDate: '',
    syllabus: '',
    fees: '',
    website: '',
    description: '',
    region: 'all',
    priority: 'high',
    source: 'Indian Army'
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setIsSuccess(false);

    try {
      const response = await fetch(`${API_BASE_URL}/exams`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        setMessage('🎉 Exam successfully saved!');
        setIsSuccess(true);
        setFormData({
          id: '',
          name: '',
          type: 'defence',
          category: 'government',
          examDate: '',
          lastRegistrationDate: '',
          syllabus: '',
          fees: '',
          website: '',
          description: '',
          region: 'all',
          priority: 'high',
          source: 'Indian Army'
        });
        if (onExamSaved) onExamSaved();
      } else {
        setMessage(result.message || 'Failed to save exam');
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Network error: Could not connect to the server');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="exam-creation-container">
      <div className="form-card">
        <div className="form-header">
          <div className="header-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L13.09 8.26L20 9.27L15 14.14L16.18 21.02L12 17.77L7.82 21.02L9 14.14L4 9.27L10.91 8.26L12 2Z" fill="currentColor"/>
            </svg>
          </div>
          <h2>Create New Exam</h2>
          <p className="form-subtitle">Fill in the details below to add a new examination</p>
        </div>

        {message && (
          <div className={`message-alert ${isSuccess ? 'success' : 'error'}`}>
            <span className="alert-icon">
              {isSuccess ? '✓' : '✗'}
            </span>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="exam-form">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">
                <span className="label-text">Exam ID</span>
                <span className="required">*</span>
              </label>
              <input
                type="text"
                name="id"
                required
                placeholder="Ex: govjob_5"
                value={formData.id}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-text">Exam Name</span>
                <span className="required">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Enter exam name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-text">Exam Type</span>
                <span className="required">*</span>
              </label>
              <div className="select-wrapper">
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="defence">Defence</option>
                  <option value="engineering">Engineering</option>
                  <option value="medical">Medical</option>
                  <option value="banking">Banking</option>
                  <option value="teaching">Teaching</option>
                  <option value="police">Police</option>
                  <option value="railway">Railway</option>
                  <option value="admission">Admission</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-text">Category</span>
                <span className="required">*</span>
              </label>
              <div className="select-wrapper">
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="government">Government</option>
                  <option value="private">Private</option>
                  <option value="state">State</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-text">Exam Date</span>
                <span className="required">*</span>
              </label>
              <input
                type="date"
                name="examDate"
                required
                value={formData.examDate}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-text">Last Registration Date</span>
                <span className="required">*</span>
              </label>
              <input
                type="date"
                name="lastRegistrationDate"
                required
                value={formData.lastRegistrationDate}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-text">Fees</span>
                <span className="required">*</span>
              </label>
              <div className="input-with-icon">
                <span className="input-icon">₹</span>
                <input
                  type="text"
                  name="fees"
                  required
                  placeholder="250"
                  value={formData.fees}
                  onChange={handleChange}
                  className="form-input with-icon"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-text">Region</span>
                <span className="required">*</span>
              </label>
              <div className="select-wrapper">
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="all">All India</option>
                  <option value="Jammu&kashmir">Jammu & Kashmir</option>
                </select>
              </div>
            </div>

            <div className="form-group full-width">
              <label className="form-label">
                <span className="label-text">Official Website</span>
                <span className="required">*</span>
              </label>
              <div className="input-with-icon">
                <span className="input-icon">🌐</span>
                <input
                  type="url"
                  name="website"
                  required
                  placeholder="https://example.com"
                  value={formData.website}
                  onChange={handleChange}
                  className="form-input with-icon"
                />
              </div>
            </div>

            <div className="form-group full-width">
              <label className="form-label">
                <span className="label-text">Syllabus</span>
                <span className="required">*</span>
              </label>
              <textarea
                name="syllabus"
                rows="3"
                required
                placeholder="Enter detailed syllabus..."
                value={formData.syllabus}
                onChange={handleChange}
                className="form-textarea"
              ></textarea>
            </div>

            <div className="form-group full-width">
              <label className="form-label">
                <span className="label-text">Description</span>
                <span className="optional">(optional)</span>
              </label>
              <textarea
                name="description"
                rows="3"
                placeholder="Additional description about the exam..."
                value={formData.description}
                onChange={handleChange}
                className="form-textarea"
              ></textarea>
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              disabled={isLoading}
              className={`submit-btn ${isLoading ? 'loading' : ''}`}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Saving Exam...
                </>
              ) : (
                <>
                  <span className="btn-icon">✓</span>
                  Save Exam
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExamCreationForm;