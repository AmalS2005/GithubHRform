import React from "react";

const Position = ({ formData, handleInputChange }) => {
  return (
    <div className="form-section">
      <h2 className="section-title">POSITION</h2>
      <p>Job Description is to be attached to this form.</p>
      
      <div className="form-row">
        <div className="form-group">
          <label>Position Title:</label>
          <input
            type="text"
            name="positionTitle"
            value={formData.positionTitle}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Department:</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Location/Site:</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Reporting to (Name):</label>
          <input
            type="text"
            name="reportingName"
            value={formData.reportingName}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <label>Reporting to (Title):</label>
          <input
            type="text"
            name="reportingTitle"
            value={formData.reportingTitle}
            onChange={handleInputChange}
          />
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Employment Status:</label>
          <div className="radio-group">
            <div className="radio-item">
              <input
                type="radio"
                id="permanent"
                name="employmentStatus"
                value="Permanent"
                checked={formData.employmentStatus === 'Permanent'}
                onChange={handleInputChange}
              />
              <label htmlFor="permanent">Permanent</label>
            </div>
            <div className="radio-item">
              <input
                type="radio"
                id="contractual"
                name="employmentStatus"
                value="Contractual"
                checked={formData.employmentStatus === 'Contractual'}
                onChange={handleInputChange}
              />
              <label htmlFor="contractual">Contractual</label>
            </div>
            <div className="radio-item">
              <input
                type="radio"
                id="temporary"
                name="employmentStatus"
                value="Temporary/Internship"
                checked={formData.employmentStatus === 'Temporary/Internship'}
                onChange={handleInputChange}
              />
              <label htmlFor="temporary">Temporary/Internship</label>
            </div>
          </div>
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Employment Hours:</label>
          <div className="radio-group">
            <div className="radio-item">
              <input
                type="radio"
                id="fullTime"
                name="employmentHours"
                value="Full-time"
                checked={formData.employmentHours === 'Full-time'}
                onChange={handleInputChange}
              />
              <label htmlFor="fullTime">Full-time</label>
            </div>
            <div className="radio-item">
              <input
                type="radio"
                id="contractualHours"
                name="employmentHours"
                value="Contractual"
                checked={formData.employmentHours === 'Contractual'}
                onChange={handleInputChange}
              />
              <label htmlFor="contractualHours">Contractual</label>
            </div>
          </div>
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Reason for Vacancy:</label>
          <div className="radio-group" style={{flexDirection: 'column', alignItems: 'flex-start'}}>
            <div className="radio-item">
              <input
                type="radio"
                id="newPosition"
                name="reasonForVacancy"
                value="Newly created position"
                checked={formData.reasonForVacancy === 'Newly created position'}
                onChange={handleInputChange}
              />
              <label htmlFor="newPosition">Newly created position</label>
            </div>
            <div className="radio-item">
              <input
                type="radio"
                id="resignation"
                name="reasonForVacancy"
                value="Replacement for resignation"
                checked={formData.reasonForVacancy === 'Replacement for resignation'}
                onChange={handleInputChange}
              />
              <label htmlFor="resignation">Replacement for resignation</label>
            </div>
            <div className="radio-item">
              <input
                type="radio"
                id="termination"
                name="reasonForVacancy"
                value="Replacement for termination"
                checked={formData.reasonForVacancy === 'Replacement for termination'}
                onChange={handleInputChange}
              />
              <label htmlFor="termination">Replacement for termination</label>
            </div>
            <div className="radio-item">
              <input
                type="radio"
                id="transfer"
                name="reasonForVacancy"
                value="Replacement for internal transfer/promotion"
                checked={formData.reasonForVacancy === 'Replacement for internal transfer/promotion'}
                onChange={handleInputChange}
              />
              <label htmlFor="transfer">Replacement for internal transfer/promotion</label>
            </div>
          </div>
        </div>
      </div>
      
      {formData.reasonForVacancy !== 'Newly created position' && (
        <div className="form-row">
          <div className="form-group">
            <label>Replacing whom (if applicable):</label>
            <input
              type="text"
              name="replaceWhom"
              value={formData.replaceWhom}
              onChange={handleInputChange}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Position;