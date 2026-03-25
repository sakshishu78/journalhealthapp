import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PhotoIcon } from '@heroicons/react/24/solid';
import './Signup.css';

export default function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    email: '',
    gender: '',
    bio: '',
    age: ''
  });

  const [profilePicture, setProfilePicture]       = useState(null);
  const [error, setError]                         = useState('');
  const [missingDetailsError, setMissingDetailsError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setProfilePicture(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const requiredFields = ['username', 'password', 'name', 'email', 'gender', 'age'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    if (missingFields.length > 0) {
      setMissingDetailsError('Please fill in all required fields.');
      return;
    }
    try {
      const formDataWithFile = new FormData();
      for (const key in formData) formDataWithFile.append(key, formData[key]);
      if (profilePicture) formDataWithFile.append('profilePicture', profilePicture);

      const response = await fetch('http://localhost:8000/signup', {
        method: 'POST',
        body: formDataWithFile,
      });

      if (response.status === 409) {
        const data = await response.json();
        setError(data.msg);
        return;
      }
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      console.log('Signup successful:', data);
      navigate('/login');
    } catch (error) {
      console.error('Error signing up:', error);
    }
  };

  const handleCancel = () => {
    setFormData({ username: '', password: '', name: '', email: '', gender: '', bio: '', age: '' });
    setProfilePicture(null);
    setError('');
    setMissingDetailsError('');
  };

  const closeModal = () => {
    setError('');
    setMissingDetailsError('');
  };

  return (
    <div className="su-page">

      {/* Error Modal */}
      {(error || missingDetailsError) && (
        <div className="su-modal-overlay">
          <div className="su-modal">
            <div className="su-modal-icon">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-8V7a1 1 0 112 0v3a1 1 0 01-2 0zm0 4a1 1 0 112 0 1 1 0 01-2 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="su-modal-title">Something went wrong</h3>
            <p className="su-modal-msg">{error || missingDetailsError}</p>
            <button onClick={closeModal} className="su-modal-btn">Close</button>
          </div>
        </div>
      )}

      {/* Ambient blobs */}
      <div className="su-blob su-blob-1" />
      <div className="su-blob su-blob-2" />

      <div className="su-wrapper">
        <form onSubmit={handleSubmit} className="su-card">

          {/* Logo */}
          <div className="su-logo">
            <div className="su-logo-dot" />
            <span className="su-logo-text">MindJournal</span>
          </div>

          <h2 className="su-heading">Create your account</h2>
          <p className="su-subheading">Start your mental wellness journey today</p>

          {/* Profile Picture */}
          <div className="su-section-label">Profile Picture</div>
          <label htmlFor="file-upload" className="su-upload-area">
            <div className="su-upload-inner">
              {profilePicture ? (
                <span className="su-upload-name">{profilePicture.name}</span>
              ) : (
                <>
                  <PhotoIcon className="su-upload-icon" aria-hidden="true" />
                  <span className="su-upload-text">
                    <span className="su-upload-link">Upload a file</span> or drag and drop
                  </span>
                  <span className="su-upload-hint">PNG, JPG, GIF up to 10MB</span>
                </>
              )}
            </div>
            <input id="file-upload" name="profilePicture" type="file" onChange={handleFileChange} className="su-file-hidden" />
          </label>

          {/* Account Fields */}
          <div className="su-section-label">Account Details</div>
          <div className="su-grid-2">
            <div className="su-field">
              <label className="su-label">Username <span className="su-req">*</span></label>
              <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="janesmith" className="su-input" />
            </div>
            <div className="su-field">
              <label className="su-label">Password <span className="su-req">*</span></label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="su-input" />
            </div>
          </div>

          <div className="su-field">
            <label className="su-label">About <span className="su-optional">(optional)</span></label>
            <textarea name="bio" rows={3} value={formData.bio} onChange={handleChange} placeholder="Write a few sentences about yourself..." className="su-input su-textarea" />
          </div>

          {/* Personal Info */}
          <div className="su-section-label">Personal Information</div>
          <div className="su-grid-2">
            <div className="su-field">
              <label className="su-label">Name <span className="su-req">*</span></label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Jane Smith" className="su-input" />
            </div>
            <div className="su-field">
              <label className="su-label">Email <span className="su-req">*</span></label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="jane@email.com" className="su-input" />
            </div>
            <div className="su-field">
              <label className="su-label">Gender <span className="su-req">*</span></label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="su-input su-select">
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non Binary">Non Binary</option>
              </select>
            </div>
            <div className="su-field">
              <label className="su-label">Age <span className="su-req">*</span></label>
              <input type="text" name="age" value={formData.age} onChange={handleChange} placeholder="22" className="su-input" />
            </div>
          </div>

          {/* Actions */}
          <div className="su-actions">
            <button type="button" onClick={handleCancel} className="su-cancel-btn">Cancel</button>
            <button type="submit" className="su-submit-btn">Create Account</button>
          </div>

          <p className="su-footer">
            Already have an account?{' '}
            <span onClick={() => navigate('/login')} className="su-footer-link">Sign in</span>
          </p>

        </form>
      </div>
    </div>
  );
}