import React, { useState, useRef } from "react";
import Position from "./position";
import Remuneration from "./remuneration";
import Budget from "./budget";
import Approval from "./approval";
import "./App.css";
import CompanyLogo from "./SMHRail.png";
import { generateHR1PDF } from "./PdfGenerator";

function App() {
  const [formData, setFormData] = useState({
    positionTitle: '',
    department: '',
    location: '',
    reportingName: '',
    reportingTitle: '',
    employmentStatus: 'Permanent',
    employmentHours: 'Full-time',
    reasonForVacancy: 'Newly created position',
    replaceWhom: '',  
    indicativeSalary: '',
    allowanceType: '',
    allowanceAmount: '',
    companyCar: { provided: 'NO', amount: '' },
    travelAllowance: { provided: 'NO', amount: '' },
    mobileAllowance: { provided: 'NO', amount: '' },
    other1: { provided: 'NO', amount: '', label: '' },
    other2: { provided: 'NO', amount: '', label: '' },
    headcountBudget: '',
    currentHeadcount: '',
    contractStaff: '',
    withinBudget: 'YES',
    hodTitle: '',
    hodName: '',
    hodSignature: '',
    hodDate: '',
    hrTitle: '',
    hrName: '',
    hrSignature: '',
    hrDate: '',
    execTitle: '',
    execName: '',
    execSignature: '',
    execDate: ''
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [logoError, setLogoError] = useState(false);
  
  // Create a ref for the form container to capture for PDF
  const formRef = useRef();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBenefitChange = (benefit, field, value) => {
    setFormData(prev => ({
      ...prev,
      [benefit]: {
        ...prev[benefit],
        [field]: value
      }
    }));
  };

  const handleHodSignatureChange = (signature) => {
    setFormData(prev => ({
      ...prev,
      hodSignature: signature
    }));
  };

  const handleHrSignatureChange = (signature) => {
    setFormData(prev => ({
      ...prev,
      hrSignature: signature
    }));
  };

  const handleExecSignatureChange = (signature) => {
    setFormData(prev => ({
      ...prev,
      execSignature: signature
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
    console.log('Form submitted:', formData);
    
    // Create a downloadable JSON file
    const blob = new Blob([JSON.stringify(formData, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = "HR1_Form_Data.json";
    link.click();
    
    alert('Form submitted successfully! Data downloaded as JSON.');
  };

  // Enhanced PDF export function
  const exportToPDF = async () => {
    try {
      // Convert the logo to a data URL if it's not already
      let logoUrl = CompanyLogo;
      if (typeof CompanyLogo === 'string' && !CompanyLogo.startsWith('data:') && !CompanyLogo.startsWith('http')) {
        // If it's a local file path, try to convert it to data URL
        try {
          const response = await fetch(CompanyLogo);
          const blob = await response.blob();
          logoUrl = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
          });
        } catch (error) {
          console.warn('Could not convert logo to data URL:', error);
          // Use a placeholder if logo conversion fails
          logoUrl = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjgwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iODAiIGZpbGw9IiNmMWYxZjEiLz48dGV4dCB4PSI3NSIgeT0iNDAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk5OSI+U01IIFJhaWwgTG9nbzwvdGV4dD48L3N2Zz4=';
        }
      }
      
      const success = await generateHR1PDF(formData, logoUrl);
      
      if (success) {
        alert('PDF downloaded successfully!');
      } else {
        alert('Error generating PDF. Please try again.');
      }
    } catch (error) {
      console.error('Error in PDF generation:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div>
      <div className="instructions" style={{
        backgroundColor: '#1a237e', // Dark blue background
        color: 'white', // White text
        padding: '15px 20px',
        borderRadius: '6px',
        marginBottom: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ margin: '0 0 10px 0', fontSize: '20px' }}>HR1 Approval to Recruit Form</h2>
        <p style={{ margin: 0, fontSize: '14px' }}>
          This form must be completed and approved before commencing any recruitment activities. Please fill out all required fields accurately.
        </p>
      </div>
      
      {/* Add PDF export button */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <button onClick={exportToPDF} className="btn-pdf" style={{
          backgroundColor: '#1a237e', // Dark blue background
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}>
          Export to PDF
        </button>
      </div>
      
      {/* Add ref to the form container */}
      <div className="container" ref={formRef}>
        {/* HEADER WITH HR1 ON LEFT AND LOGO ON RIGHT */}
        <div className="header" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          marginBottom: '20px',
          paddingBottom: '15px',
          borderBottom: '2px solid #2c3e50'
        }}>
          {/* HR1 on the left */}
          <div className="hr1-container" style={{ flex: 1 }}>
            <div className="hr1-heading" style={{ 
              fontSize: '24px', 
              fontWeight: 'bold', 
              color: '#1a237e', // Dark blue color
              backgroundColor: '#e8eaf6', // Light blue background
              padding: '10px 15px',
              borderRadius: '6px',
              display: 'inline-block'
            }}>
              HR1
            </div>
          </div>
          
          {/* Title and subtitle in the center */}
          <div className="header-center" style={{ 
            flex: 2, 
            textAlign: 'center',
            padding: '0 20px'
          }}>
            <h1 className="form-title" style={{ 
              fontSize: '24px', 
              fontWeight: 'bold', 
              color: '#1a237e', // Dark blue color
              marginBottom: '10px',
              marginTop: '0'
            }}>
              Manpower Requisition Form
            </h1>
            <p className="form-subtitle" style={{ 
              fontSize: '14px', 
              color: '#555555', 
              fontStyle: 'italic', 
              lineHeight: '1.4',
              margin: '0'
            }}>
              This form MUST be completed prior to the commencement of recruitment activities. 
              Completion and approval of this form is designed to ensure there is headcount and 
              budget approval for the recruitment within the function and/or Country
            </p>
          </div>
          
          {/* Logo on the right */}
          <div className="logo-container" style={{ 
            flex: 1, 
            display: 'flex', 
            justifyContent: 'flex-end',
            alignItems: 'flex-start'
          }}>
            {!logoError ? (
              <img 
                src={CompanyLogo} 
                alt="SMH Rail Logo" 
                className="company-logo"
                style={{ width: '120px', height: '60px' }}
                onError={() => setLogoError(true)}  
              />
            ) : (
              <div className="logo-placeholder" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: '120px',
                height: '60px',
                border: '1px dashed #ccc',
                backgroundColor: '#f9f9f9',
                color: '#1a237e', // Dark blue text
                fontWeight: 'bold'
              }}>
                <div className="icon">🏢</div>
                <div style={{ fontSize: '12px' }}>SMH Rail Logo</div>
              </div>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Position 
            formData={formData} 
            handleInputChange={handleInputChange} 
          />
          
          <Remuneration 
            formData={formData} 
            handleInputChange={handleInputChange}
            handleBenefitChange={handleBenefitChange}
          />
          
          <Budget 
            formData={formData} 
            handleInputChange={handleInputChange}
          />
          
          <Approval 
            formData={formData}
            handleHodSignatureChange={handleHodSignatureChange}
            handleHrSignatureChange={handleHrSignatureChange}
            handleExecSignatureChange={handleExecSignatureChange}
            handleInputChange={handleInputChange}
          />

          <div className="form-section" style={{textAlign: 'center'}}>
            <button type="submit" className="btn-submit" style={{
              backgroundColor: '#1a237e', // Dark blue background
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '16px'
            }}>
              Submit Form
            </button>
          </div>
        </form>

        {submittedData && (
          <div className="form-section">
            <h2 className="section-title">Submitted Data</h2>
            <pre>{JSON.stringify(submittedData, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;