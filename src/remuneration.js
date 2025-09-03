import React from "react";

const Remuneration = ({ formData, handleInputChange, handleBenefitChange }) => {
  return (
    <div className="form-section">
      <h2 className="section-title">REMUNERATION</h2>
      <p className="form-note">Please complete either Award or Monthly. Note: these are indicative costs only. (To be filled up by HRD)</p>
      
      <div className="form-row">
        <div className="form-group">
          <label>A) Indicative Base Salary:</label>
          <input
            type="text"
            name="indicativeSalary"
            value={formData.indicativeSalary}
            onChange={handleInputChange}
            placeholder="RM"
          />
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>B) Allowances: Please state:</label>
          <input
            type="text"
            name="allowanceType"
            value={formData.allowanceType}
            onChange={handleInputChange}
            placeholder="Type of allowance"
            style={{marginBottom: '10px'}}
          />
          <div style={{display: 'flex', alignItems: 'center'}}>
            <span>Amount: RM</span>
            <input
              type="text"
              name="allowanceAmount"
              value={formData.allowanceAmount}
              onChange={handleInputChange}
              placeholder="Amount"
              style={{width: '150px', marginLeft: '10px'}}
            />
          </div>
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group-full">
          <label>C) Other Benefits:</label>
          
          <div className="benefit-item">
            <span>Company Car</span>
            <select
              value={formData.companyCar.provided}
              onChange={(e) => handleBenefitChange('companyCar', 'provided', e.target.value)}
            >
              <option value="NO">NO</option>
              <option value="YES">YES</option>
            </select>
            {formData.companyCar.provided === 'YES' && (
              <input
                type="text"
                placeholder="Amount"
                value={formData.companyCar.amount}
                onChange={(e) => handleBenefitChange('companyCar', 'amount', e.target.value)}
              />
            )}
          </div>
          
          <div className="benefit-item">
            <span>Travel/Petrol Allowance</span>
            <select
              value={formData.travelAllowance.provided}
              onChange={(e) => handleBenefitChange('travelAllowance', 'provided', e.target.value)}
            >
              <option value="NO">NO</option>
              <option value="YES">YES</option>
            </select>
            {formData.travelAllowance.provided === 'YES' && (
              <input
                type="text"
                placeholder="Amount"
                value={formData.travelAllowance.amount}
                onChange={(e) => handleBenefitChange('travelAllowance', 'amount', e.target.value)}
              />
            )}
          </div>
          
          <div className="benefit-item">
            <span>Mobile Allowance</span>
            <select
              value={formData.mobileAllowance.provided}
              onChange={(e) => handleBenefitChange('mobileAllowance', 'provided', e.target.value)}
            >
              <option value="NO">NO</option>
              <option value="YES">YES</option>
            </select>
            {formData.mobileAllowance.provided === 'YES' && (
              <input
                type="text"
                placeholder="Amount"
                value={formData.mobileAllowance.amount}
                onChange={(e) => handleBenefitChange('mobileAllowance', 'amount', e.target.value)}
              />
            )}
          </div>
          
          <div className="benefit-item">
            <span>Other:</span>
            <select
              value={formData.other1.provided}
              onChange={(e) => handleBenefitChange('other1', 'provided', e.target.value)}
            >
              <option value="NO">NO</option>
              <option value="YES">YES</option>
            </select>
            {formData.other1.provided === 'YES' && (
              <>
                <input
                  type="text"
                  placeholder="Benefit description"
                  value={formData.other1.label}
                  onChange={(e) => handleBenefitChange('other1', 'label', e.target.value)}
                  style={{marginLeft: '10px'}}
                />
                <input
                  type="text"
                  placeholder="Amount"
                  value={formData.other1.amount}
                  onChange={(e) => handleBenefitChange('other1', 'amount', e.target.value)}
                  style={{marginLeft: '10px'}}
                />
              </>
            )}
          </div>
          
          <div className="benefit-item">
            <span>Other:</span>
            <select
              value={formData.other2.provided}
              onChange={(e) => handleBenefitChange('other2', 'provided', e.target.value)}
            >
              <option value="NO">NO</option>
              <option value="YES">YES</option>
            </select>
            {formData.other2.provided === 'YES' && (
              <>
                <input
                  type="text"
                  placeholder="Benefit description"
                  value={formData.other2.label}
                  onChange={(e) => handleBenefitChange('other2', 'label', e.target.value)}
                  style={{marginLeft: '10px'}}
                />
                <input
                  type="text"
                  placeholder="Amount"
                  value={formData.other2.amount}
                  onChange={(e) => handleBenefitChange('other2', 'amount', e.target.value)}
                  style={{marginLeft: '10px'}}
                />
              </>
            )}
          </div>
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Total Indicative RM: (A+B+C)</label>
          <input
            type="text"
            readOnly
            value={`RM ${(
              parseFloat(formData.indicativeSalary || 0) +
              parseFloat(formData.allowanceAmount || 0) +
              parseFloat(formData.companyCar.amount || 0) +
              parseFloat(formData.travelAllowance.amount || 0) +
              parseFloat(formData.mobileAllowance.amount || 0) +
              parseFloat(formData.other1.amount || 0) +
              parseFloat(formData.other2.amount || 0)
            ).toFixed(2)}`}
            style={{fontWeight: 'bold'}}
          />
        </div>
      </div>
    </div>
  );
};

export default Remuneration;