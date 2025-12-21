import React, { useState } from "react";
import "./Resume.css"; // <-- CSS file ko yahan import kiya hai

export const Resume = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    skills: "",
    designation: "",
    address: "",
    show: false,
  });

  const handleForm = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please enter Name and Email");
      return;
    }
    setFormData({ ...formData, show: true });
  };

  return (
    <div className="page-wrapper">
      {/* FORM SECTION */}
      <div className="form-card">
        <h2 className="form-title">Resume Builder</h2>
        <form onSubmit={handleForm}>
          <div className="input-group">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="input-group">
            <label>Job Title</label>
            <input type="text" placeholder="Software Engineer" onChange={(e) => setFormData({...formData, designation: e.target.value})} />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input type="email" placeholder="example@gmail.com" onChange={(e) => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className="input-group">
            <label>Phone</label>
            <input type="text" placeholder="+92..." onChange={(e) => setFormData({...formData, phone: e.target.value})} />
          </div>
          <div className="input-group">
            <label>Education</label>
            <input type="text" placeholder="Degree Name" onChange={(e) => setFormData({...formData, education: e.target.value})} />
          </div>
          <div className="input-group">
            <label>Skills (comma separated)</label>
            <input type="text" placeholder="React, Node, Java" onChange={(e) => setFormData({...formData, skills: e.target.value})} />
          </div>
          <div className="input-group">
            <label>Experience</label>
            <textarea rows="4" placeholder="Describe your experience" onChange={(e) => setFormData({...formData, experience: e.target.value})}></textarea>
          </div>
          <button type="submit" className="submit-btn">Generate Preview</button>
        </form>
      </div>

      {/* PREVIEW SECTION */}
      <div className="preview-container">
        {formData.show ? (
          <div className="resume-paper">
            <div className="sidebar">
              <div className="profile-avatar">{formData.name.charAt(0).toUpperCase()}</div>

              <div className="side-section">
                <h4 className="side-title">Contact</h4>
                <p className="side-text">📞 {formData.phone}</p>
                <p className="side-text">📧 {formData.email}</p>
              </div>

              <div className="side-section">
                <h4 className="side-title">Skills</h4>
                <div className="skill-container">
                  {formData.skills.split(",").map((s, i) => (
                    <span key={i} className="skill-tag">{s.trim()}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="main-content">
              <div className="resume-header">
                <h1>{formData.name}</h1>
                <h3>{formData.designation}</h3>
              </div>

              <div className="main-section">
                <h4>Education</h4>
                <p className="content-text">{formData.education}</p>
              </div>

              <div className="main-section">
                <h4>Experience</h4>
                <p className="content-text" style={{whiteSpace: 'pre-line'}}>{formData.experience}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="placeholder-box">
            <p>Form bhariye resume preview dekhne ke liye</p>
          </div>
        )}
      </div>
    </div>
  );
};
