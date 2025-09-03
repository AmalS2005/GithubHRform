import React from "react";

const Budget = ({ formData, handleInputChange }) => {
  return (
    <div className="form-section">
      <h2 className="section-title">BUDGET</h2>
      <p className="form-note">Headcount budget information is to be provided as the correct status of the business stream.</p>
      
      <div className="form-row">
        <div className="form-group">
          <label>Headcount Budget:</label>
          <input
            type="text"
            name="headcountBudget"
            value={formData.headcountBudget}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <label>Current Headcount*:</label>
          <input
            type="text"
            name="currentHeadcount"
            value={formData.currentHeadcount}
            onChange={handleInputChange}
          />
          <p className="form-note">*Include any positions currently being recruited in the current headcount budget.</p>
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Contract Staff:</label>
          <input
            type="text"
            name="contractStaff"
            value={formData.contractStaff}
            onChange={handleInputChange}
          />
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>The position and proposed remuneration is within cost budget:</label>
          <div className="radio-group">
            <div className="radio-item">
              <input
                type="radio"
                id="withinBudgetYes"
                name="withinBudget"
                value="YES"
                checked={formData.withinBudget === 'YES'}
                onChange={handleInputChange}
              />
              <label htmlFor="withinBudgetYes">YES</label>
            </div>
            <div className="radio-item">
              <input
                type="radio"
                id="withinBudgetNo"
                name="withinBudget"
                value="NO"
                checked={formData.withinBudget === 'NO'}
                onChange={handleInputChange}
              />
              <label htmlFor="withinBudgetNo">NO</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Budget;