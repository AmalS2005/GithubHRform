import React, { useState, useRef, useEffect } from "react";

// SignaturePad Component (unchanged)
const SignaturePad = ({ onSave }) => {
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);

    // Initialize canvas context
    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext('2d');
            
            // Set canvas size
            canvas.width = canvas.offsetWidth;
            canvas.height = 150;
            
            // Set canvas style
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.strokeStyle = '#000';
            
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }, []);

    const startDrawing = (e) => {
        e.preventDefault();
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const rect = canvas.getBoundingClientRect();
        const ctx = canvas.getContext('2d');
        ctx.beginPath();
        
        if (e.type === 'mousedown') {
            ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
        } else if (e.type === 'touchstart') {
            ctx.moveTo(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
        }
        
        setIsDrawing(true);
    };

    const draw = (e) => {
        e.preventDefault();
        if (!isDrawing) return;
        
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const rect = canvas.getBoundingClientRect();
        const ctx = canvas.getContext('2d');
        
        if (e.type === 'mousemove') {
            ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        } else if (e.type === 'touchmove') {
            ctx.lineTo(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
        }
        
        ctx.stroke();
    };

    const stopDrawing = () => {
        setIsDrawing(false);
    };

    const clearSignature = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const saveSignature = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const dataURL = canvas.toDataURL('image/png');
        onSave(dataURL);
    };

    return (
        <div className="signature-pad-container">
            <canvas
                ref={canvasRef}
                className="signature-pad"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseOut={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                style={{ width: '100%', height: '150px', border: '1px solid #000' }}
            />
            <div className="signature-actions">
                <button type="button" className="signature-btn btn-clear" onClick={clearSignature}>
                    Clear
                </button>
                <button type="button" className="signature-btn btn-save" onClick={saveSignature}>
                    Save Signature
                </button>
            </div>
        </div>
    );
};

// Signature Options Component
const SignatureOptions = ({ onSignatureChange, signatureType, setSignatureType }) => {
    const [signature, setSignature] = useState(null);

    const handleSignatureSave = (dataURL) => {
        setSignature(dataURL);
        onSignatureChange(dataURL);
    };

    const handleNameChange = (e) => {
        const name = e.target.value;
        setSignature(name);
        onSignatureChange(name);
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            const imageDataUrl = event.target.result;
            setSignature(imageDataUrl);
            onSignatureChange(imageDataUrl);
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="signature-options">
            <div className="signature-type-selector">
                <button
                    type="button"
                    className={`signature-type-btn ${signatureType === "upload" ? "active" : ""}`}
                    onClick={() => setSignatureType("upload")}
                >
                    Upload Image
                </button>
                <button
                    type="button"
                    className={`signature-type-btn ${signatureType === "draw" ? "active" : ""}`}
                    onClick={() => setSignatureType("draw")}
                >
                    Draw
                </button>
                <button
                    type="button"
                    className={`signature-type-btn ${signatureType === "type" ? "active" : ""}`}
                    onClick={() => setSignatureType("type")}
                >
                    Type
                </button>
            </div>

            {signatureType === "upload" && (
                <input type="file" accept="image/*" onChange={handleFileUpload} />
            )}

            {signatureType === "draw" && <SignaturePad onSave={handleSignatureSave} />}

            {signatureType === "type" && (
                <input
                    type="text"
                    placeholder="Type your name here"
                    onChange={handleNameChange}
                    className="signature-type-input"
                />
            )}

            {signature && (
                <div className="signature-preview">
                    <p>Signature Preview:</p>
                    {signatureType === "type" ? (
                        <strong>{signature}</strong>
                    ) : (
                        <img src={signature} alt="Signature preview" style={{ maxWidth: '100%', maxHeight: '100px' }} />
                    )}
                </div>
            )}
        </div>
    );
};

// Main Approval Component with Side-by-Side Layout
const Approval = ({ 
  handleHodSignatureChange, 
  handleHrSignatureChange, 
  handleExecSignatureChange,
  handleInputChange,
  formData
}) => {
  const [activeSignature, setActiveSignature] = useState(null);
  const [signatureType, setSignatureType] = useState("upload");

  const handleSignatureFieldClick = (field) => {
    setActiveSignature(activeSignature === field ? null : field);
  };

  const handleSignatureChange = (signature, field) => {
    if (field === 'hod') {
      handleHodSignatureChange(signature);
    } else if (field === 'hr') {
      handleHrSignatureChange(signature);
    } else if (field === 'exec') {
      handleExecSignatureChange(signature);
    }
    setActiveSignature(null);
  };

  return (
    <div className="form-section">
      <h2 className="section-title">APPROVAL</h2>
      <p className="approval-description">
        <strong>Position Description to be attached to this form in order for it to be approved.</strong>
      </p>
      
      <div className="approval-container">
        {/* Heads of Department Section */}
        <div className="approval-box">
          <div className="approval-header">
            <strong>Heads of Department:</strong>
          </div>
          
          <div className="approval-fields">
            <div 
              className="signature-field"
              onClick={() => handleSignatureFieldClick('hod')}
            >
              <div className="signature-space">
                {formData.hodSignature ? (
                  typeof formData.hodSignature === 'string' && formData.hodSignature.startsWith('data:image') ? (
                    <img src={formData.hodSignature} alt="Signature" className="signature-image" />
                  ) : (
                    <span>{formData.hodSignature}</span>
                  )
                ) : (
                  <span className="signature-placeholder">Click to add signature</span>
                )}
              </div>
              <div className="field-label">Signature</div>
            </div>
            
            <div className="approval-field">
              <input
                type="text"
                name="hodName"
                value={formData.hodName || ''}
                onChange={handleInputChange}
                placeholder="Name"
                className="approval-input"
              />
              <div className="field-label"></div>
            </div>
            
            <div className="approval-field">
              <input
                type="text"
                name="hodTitle"
                value={formData.hodTitle || ''}
                onChange={handleInputChange}
                placeholder="Title"
                className="approval-input"
              />
              <div className="field-label"></div>
            </div>
            
            <div className="approval-field">
              <input
                type="date"
                name="hodDate"
                value={formData.hodDate || ''}
                onChange={handleInputChange}
                className="approval-input"
              />
              <div className="field-label">Date</div>
            </div>
          </div>

          {activeSignature === 'hod' && (
            <SignatureOptions 
              onSignatureChange={(signature) => handleSignatureChange(signature, 'hod')}
              signatureType={signatureType}
              setSignatureType={setSignatureType}
            />
          )}
        </div>

        {/* Human Resources Section */}

        <div className="approval-box">
          <div className="approval-header">
  <strong>Human<br />Resources:</strong>
</div>
          
          <div className="approval-fields">
            <div 
              className="signature-field"
              onClick={() => handleSignatureFieldClick('hr')}
            >
              <div className="signature-space">
                {formData.hrSignature ? (
                  typeof formData.hrSignature === 'string' && formData.hrSignature.startsWith('data:image') ? (
                    <img src={formData.hrSignature} alt="Signature" className="signature-image" />
                  ) : (
                    <span>{formData.hrSignature}</span>
                  )
                ) : (
                  <span className="signature-placeholder">Click to add signature</span>
                )}
              </div>
              <div className="field-label">Signature</div>
            </div>
            
            <div className="approval-field">
              <input
                type="text"
                name="hrName"
                value={formData.hrName || ''}
                onChange={handleInputChange}
                placeholder="Name"
                className="approval-input"
              />
              <div className="field-label"></div>
            </div>
            
            <div className="approval-field">
              <input
                type="text"
                name="hrTitle"
                value={formData.hrTitle || ''}
                onChange={handleInputChange}
                placeholder="Title"
                className="approval-input"
              />
              <div className="field-label"></div>
            </div>
            
            <div className="approval-field">
              <input
                type="date"
                name="hrDate"
                value={formData.hrDate || ''}
                onChange={handleInputChange}
                className="approval-input"
              />
              <div className="field-label">Date</div>
            </div>
          </div>

          {activeSignature === 'hr' && (
            <SignatureOptions 
              onSignatureChange={(signature) => handleSignatureChange(signature, 'hr')}
              signatureType={signatureType}
              setSignatureType={setSignatureType}
            />
          )}
        </div>

        {/* Executive Committee Section */}
        <div className="approval-box">
          <div className="approval-header">
            <strong>Executive Committee / COO/ CMD:</strong>
          </div>
          
          <div className="approval-fields">
            <div 
              className="signature-field"
              onClick={() => handleSignatureFieldClick('exec')}
            >
              <div className="signature-space manual-signature">
                {formData.execSignature ? (
                  typeof formData.execSignature === 'string' && formData.execSignature.startsWith('data:image') ? (
                    <img src={formData.execSignature} alt="Signature" className="signature-image" />
                  ) : (
                    <span>{formData.execSignature}</span>
                  )
                ) : (
                  <span className="signature-placeholder">Manual Signature Area</span>
                )}
              </div>
              <div className="field-label">Signature</div>
            </div>
            
            <div className="approval-field">
              <input
                type="text"
                name="execName"
                value={formData.execName || ''}
                onChange={handleInputChange}
                placeholder="Name"
                className="approval-input"
              />
              <div className="field-label"></div>
            </div>
            
            <div className="approval-field">
              <input
                type="text"
                name="execTitle"
                value={formData.execTitle || ''}
                onChange={handleInputChange}
                placeholder="Title"
                className="approval-input"
              />
              <div className="field-label"></div>
            </div>
            
            <div className="approval-field">
              <input
                type="date"
                name="execDate"
                value={formData.execDate || ''}
                onChange={handleInputChange}
                className="approval-input"
              />
              <div className="field-label">Date</div>
            </div>
          </div>

          {activeSignature === 'exec' && (
            <SignatureOptions 
              onSignatureChange={(signature) => handleSignatureChange(signature, 'exec')}
              signatureType={signatureType}
              setSignatureType={setSignatureType}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Approval;