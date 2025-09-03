import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import { pdf } from '@react-pdf/renderer';

// Create styles with dark blue theme
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 30,
    fontSize: 10,
    lineHeight: 1.4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15, // Reduced margin
    borderBottom: '2 solid #1a237e',
    paddingBottom: 10, // Reduced padding
  },
  headerCenter: {
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
},
  hr1Heading: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#FFFFFF',
  backgroundColor: '#1a237e',
  borderRadius: 6,
  marginBottom: 8,
  width: 80,
  height: 40,
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
  paddingVertical: 8,

},
  headerContent: {
    width: '100%',
  },
  mainTitle: {
    fontSize: 16, // Slightly smaller
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 6, // Reduced margin
    textAlign: 'center',
  },
  headerDescription: {
    fontSize: 9, // Slightly smaller
    color: '#555555',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 1.3,
  },
  logoContainer: {
    width: 120, // Reduced width
    alignItems: 'flex-end',
    marginTop: 8, // Reduced margin
  },
  logo: {
    width: 120, // Reduced size
    height: 60, // Reduced size
  },
  companyInfo: {
    position: 'absolute',
    top: 8, // Adjusted position
    right: 25, // Adjusted position
    textAlign: 'right',
    fontSize: 9, // Slightly smaller
    color: '#1a237e',
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 15, // Reduced margin
    border: '1 solid #dddddd',
    padding: 12, // Reduced padding
  },
  sectionTitle: {
    backgroundColor: '#e8eaf6',
    color: '#1a237e',
    padding: '6 10', // Reduced padding
    margin: '-12 -12 12 -12', // Adjusted margins
    fontWeight: 'bold',
    borderBottom: '1 solid #dddddd',
    fontSize: 11, // Slightly smaller
  },
  formRow: {
    flexDirection: 'row',
    marginBottom: 10, // Reduced margin
    gap: 15, // Reduced gap
  },
  formGroup: {
    flex: 1,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 3, // Reduced margin
    fontSize: 9, // Slightly smaller
    color: '#1a237e',
  },
  value: {
    marginBottom: 6, // Reduced margin
    fontSize: 9, // Slightly smaller
  },
  radioGroup: {
    flexDirection: 'row',
    gap: 12, // Reduced gap
    marginTop: 4, // Reduced margin
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  approvalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12, // Reduced gap
    marginBottom: 8, // Reduced margin
  },
  approvalBox: {
    flex: 1,
    border: '1 solid #dddddd',
    padding: 8, // Reduced padding
    backgroundColor: '#f8f9fa',
  },
  approvalHeader: {
    fontWeight: 'bold',
    marginBottom: 8, // Reduced margin
    color: '#1a237e',
    textAlign: 'center',
    fontSize: 10, // Slightly smaller
  },
  approvalFields: {
    flexDirection: 'column',
    gap: 6, // Reduced gap
  },
  approvalField: {
    marginBottom: 4, // Reduced margin
  },
  approvalInput: {
    border: '1 solid #cccccc',
    padding: '4 6', // Reduced padding
    borderRadius: 3,
    minHeight: 18, // Reduced height
    marginBottom: 2,
  },
  fieldLabel: {
    fontSize: 7, // Slightly smaller
    color: '#666666',
    textAlign: 'center',
  },
  // CHANGED: Increased signature space height by 20 pixels
  signatureSpace: {
    height: 55, // Increased from 35 to 55 (20 pixels more)
    border: '1 solid #cccccc',
    marginBottom: 4, // Reduced margin
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  // CHANGED: Increased manual signature space height by 20 pixels
  manualSignatureSpace: {
    height: 55, // Increased from 35 to 55 (20 pixels more)
    border: '1 dashed #999999',
    marginBottom: 4, // Reduced margin
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff8e1',
  },
  // CHANGED: Increased signature image height to match new signature space
  signatureImage: {
    width: '100%',
    height: 50, // Increased from 30 to 50 (20 pixels more)
    objectFit: 'contain',
  },
  compactText: {
    fontSize: 8, // Smaller text for compact areas
    lineHeight: 1.2, // Tighter line height
  },
});

// Create PDF Document component with two pages
const HR1PDFDocument = ({ formData, logoUrl }) => (
  <Document>
    {/* First Page */}
    <Page size="A4" style={styles.page}>
      {/* Company Info at top right */}
      <View style={styles.companyInfo}>
        <Text></Text>
        <Text></Text>
        <Text style={{fontStyle: 'italic'}}></Text>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.hr1Heading}>HR1</Text>
          <View style={styles.headerContent}>
            <Text style={styles.mainTitle}>Manpower Requisition Form</Text>
            <Text style={styles.headerDescription}>
              This form MUST be completed prior to the commencement of recruitment activities. 
              Completion and approval of this form is designed to ensure there is headcount and 
              budget approval for the recruitment within the function and/or Country
            </Text>
          </View>
        </View>
        <View style={styles.logoContainer}>
          {logoUrl && <Image src={logoUrl} style={styles.logo} />}
        </View>
      </View>

      {/* POSITION Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>POSITION</Text>
        <Text style={{ marginBottom: 8, fontStyle: 'italic', fontSize: 9 }}>
          Job Description is to be attached to this form.
        </Text>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Position Title:</Text>
            <Text style={styles.value}>{formData.positionTitle || ''}</Text>
          </View>
        </View>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Department:</Text>
            <Text style={styles.value}>{formData.department || ''}</Text>
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Location/Site:</Text>
            <Text style={styles.value}>{formData.location || ''}</Text>
          </View>
        </View>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Reporting to (Name):</Text>
            <Text style={styles.value}>{formData.reportingName || ''}</Text>
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Reporting to (Title):</Text>
            <Text style={styles.value}>{formData.reportingTitle || ''}</Text>
          </View>
        </View>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Employment Status:</Text>
            <Text style={styles.value}>{formData.employmentStatus || ''}</Text>
          </View>
        </View>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Employment Hours:</Text>
            <Text style={styles.value}>{formData.employmentHours || ''}</Text>
          </View>
        </View>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Reason for Vacancy:</Text>
            <Text style={styles.value}>{formData.reasonForVacancy || ''}</Text>
          </View>
        </View>

        {formData.reasonForVacancy !== 'Newly created position' && (
          <View style={styles.formRow}>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Replacing whom (if applicable):</Text>
              <Text style={styles.value}>{formData.replaceWhom || ''}</Text>
            </View>
          </View>
        )}
      </View>

      {/* REMUNERATION Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>REMUNERATION</Text>
        <Text style={{ marginBottom: 8, fontStyle: 'italic', fontSize: 9 }}>
          Please complete either Award or Monthly. Note: these are indicative costs only. (To be filled up by HRD)
        </Text>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>A) Indicative Base Salary:</Text>
            <Text style={styles.value}>{formData.indicativeSalary ? `RM ${formData.indicativeSalary}` : ''}</Text>
          </View>
        </View>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>B) Allowances:</Text>
            <Text style={styles.value}>{formData.allowanceType || ''}</Text>
            <Text style={styles.value}>{formData.allowanceAmount ? `Amount: RM ${formData.allowanceAmount}` : ''}</Text>
          </View>
        </View>

        <View style={{ marginBottom: 8 }}>
          <Text style={styles.label}>C) Other Benefits:</Text>
          
          <View style={{...styles.formRow, marginBottom: 6}}>
            <Text style={{ width: 130, fontSize: 9 }}>Company Car</Text>
            <Text style={{fontSize: 9}}>{formData.companyCar?.provided || ''}</Text>
            {formData.companyCar?.provided === 'YES' && (
              <Text style={{fontSize: 9}}>RM {formData.companyCar?.amount || ''}</Text>
            )}
          </View>

          <View style={{...styles.formRow, marginBottom: 6}}>
            <Text style={{ width: 130, fontSize: 9 }}>Travel/Petrol Allowance</Text>
            <Text style={{fontSize: 9}}>{formData.travelAllowance?.provided || ''}</Text>
            {formData.travelAllowance?.provided === 'YES' && (
              <Text style={{fontSize: 9}}>RM {formData.travelAllowance?.amount || ''}</Text>
            )}
          </View>

          <View style={{...styles.formRow, marginBottom: 6}}>
            <Text style={{ width: 130, fontSize: 9 }}>Mobile Allowance</Text>
            <Text style={{fontSize: 9}}>{formData.mobileAllowance?.provided || ''}</Text>
            {formData.mobileAllowance?.provided === 'YES' && (
              <Text style={{fontSize: 9}}>RM {formData.mobileAllowance?.amount || ''}</Text>
            )}
          </View>

          <View style={{...styles.formRow, marginBottom: 6}}>
            <Text style={{ width: 130, fontSize: 9 }}>Other:</Text>
            <Text style={{fontSize: 9}}>{formData.other1?.provided || ''}</Text>
            {formData.other1?.provided === 'YES' && (
              <>
                <Text style={{fontSize: 9}}>{formData.other1?.label || ''}</Text>
                <Text style={{fontSize: 9}}>RM {formData.other1?.amount || ''}</Text>
              </>
            )}
          </View>

          <View style={{...styles.formRow, marginBottom: 6}}>
            <Text style={{ width: 130, fontSize: 9 }}>Other:</Text>
            <Text style={{fontSize: 9}}>{formData.other2?.provided || ''}</Text>
            {formData.other2?.provided === 'YES' && (
              <>
                <Text style={{fontSize: 9}}>{formData.other2?.label || ''}</Text>
                <Text style={{fontSize: 9}}>RM {formData.other2?.amount || ''}</Text>
              </>
            )}
          </View>
        </View>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Total Indicative RM: (A+B+C)</Text>
            <Text style={{...styles.value, fontWeight: 'bold'}}>
              RM {(
                parseFloat(formData.indicativeSalary || 0) +
                parseFloat(formData.allowanceAmount || 0) +
                parseFloat(formData.companyCar?.amount || 0) +
                parseFloat(formData.travelAllowance?.amount || 0) +
                parseFloat(formData.mobileAllowance?.amount || 0) +
                parseFloat(formData.other1?.amount || 0) +
                parseFloat(formData.other2?.amount || 0)
              ).toFixed(2)}
            </Text>
          </View>
        </View>
      </View>
    </Page>

    {/* Second Page */}
    <Page size="A4" style={styles.page}>
      {/* Company Info at top right */}
      <View style={styles.companyInfo}>
        <Text></Text>
        <Text></Text>
        <Text style={{fontStyle: 'italic'}}></Text>
      </View>

      {/* BUDGET Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>BUDGET</Text>
        <Text style={{ marginBottom: 8, fontStyle: 'italic', fontSize: 9 }}>
          Headcount budget information is to be provided as the correct status of the business stream.
        </Text>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Headcount Budget:</Text>
            <Text style={styles.value}>{formData.headcountBudget || ''}</Text>
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Current Headcount*:</Text>
            <Text style={styles.value}>{formData.currentHeadcount || ''}</Text>
            <Text style={{...styles.value, fontStyle: 'italic', fontSize: 8 }}>
              *Include any positions currently being recruited in the current headcount budget.
            </Text>
          </View>
        </View>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Contract Staff:</Text>
            <Text style={styles.value}>{formData.contractStaff || ''}</Text>
          </View>
        </View>

        <View style={styles.formRow}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              The position and proposed remuneration is within cost budget:
            </Text>
            <Text style={styles.value}>{formData.withinBudget || ''}</Text>
          </View>
        </View>
      </View>

      {/* APPROVAL Section - Side by Side Layout */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>APPROVAL</Text>
        <Text style={{ marginBottom: 12, fontStyle: 'italic', fontSize: 9 }}>
          Position Description to be attached to this form in order for it to be approved.
        </Text>

        <View style={styles.approvalContainer}>
          {/* Heads of Department Box */}
          <View style={styles.approvalBox}>
            <Text style={{...styles.approvalHeader, fontSize: 9}}>Heads of{"\n"}Department:</Text>
            <View style={styles.approvalFields}>
              {/* Signature */}
              <View style={styles.approvalField}>
                <View style={styles.signatureSpace}>
                  {formData.hodSignature && formData.hodSignature.startsWith('data:image') ? (
                    <Image src={formData.hodSignature} style={styles.signatureImage} />
                  ) : (
                    <Text style={styles.compactText}>{formData.hodSignature || ''}</Text>
                  )}
                </View>
                <Text style={styles.fieldLabel}>Signature</Text>
              </View>
              
              {/* Name */}
              <View style={styles.approvalField}>
                <View style={styles.approvalInput}>
                  <Text style={styles.compactText}>{formData.hodName || ''}</Text>
                </View>
                <Text style={styles.fieldLabel}>(Print Name)</Text>
              </View>
              
              {/* Title */}
              <View style={styles.approvalField}>
                <View style={styles.approvalInput}>
                  <Text style={styles.compactText}>{formData.hodTitle || ''}</Text>
                </View>
                <Text style={styles.fieldLabel}>(Title)</Text>
              </View>
              
              {/* Date */}
              <View style={styles.approvalField}>
                <View style={styles.approvalInput}>
                  <Text style={styles.compactText}>{formData.hodDate || ''}</Text>
                </View>
                <Text style={styles.fieldLabel}>Date</Text>
              </View>
            </View>
          </View>

          {/* Human Resources Box */}
          <View style={styles.approvalBox}>
            <Text style={styles.approvalHeader}> Human{"\n"}Resources:
          </Text>
            <View style={styles.approvalFields}>
              {/* Signature */}
              <View style={styles.approvalField}>
                <View style={styles.signatureSpace}>
                  {formData.hrSignature && formData.hrSignature.startsWith('data:image') ? (
                    <Image src={formData.hrSignature} style={styles.signatureImage} />
                  ) : (
                    <Text style={styles.compactText}>{formData.hrSignature || ''}</Text>
                  )}
                </View>
                <Text style={styles.fieldLabel}>Signature</Text>
              </View>
              
              {/* Name */}
              <View style={styles.approvalField}>
                <View style={styles.approvalInput}>
                  <Text style={styles.compactText}>{formData.hrName || ''}</Text>
                </View>
                <Text style={styles.fieldLabel}>(Print Name)</Text>
              </View>
              
              {/* Title */}
              <View style={styles.approvalField}>
                <View style={styles.approvalInput}>
                  <Text style={styles.compactText}>{formData.hrTitle || ''}</Text>
                </View>
                <Text style={styles.fieldLabel}>(Title)</Text>
              </View>
              
              {/* Date */}
              <View style={styles.approvalField}>
                <View style={styles.approvalInput}>
                  <Text style={styles.compactText}>{formData.hrDate || ''}</Text>
                </View>
                <Text style={styles.fieldLabel}>Date</Text>
              </View>
            </View>
          </View>

          {/* Executive Committee Box */}
          <View style={styles.approvalBox}>
            <Text style={{...styles.approvalHeader, fontSize: 9}}>Executive Committee / COO/ CMD:</Text>
            <View style={styles.approvalFields}>
              {/* Signature */}
              <View style={styles.approvalField}>
                <View style={styles.manualSignatureSpace}>
                  <Text style={{ color: '#999999', fontStyle: 'italic', fontSize: 8 }}>
                    Manual Signature Area
                  </Text>
                </View>
                <Text style={styles.fieldLabel}>Signature</Text>
              </View>
              
              {/* Name */}
              <View style={styles.approvalField}>
                <View style={styles.approvalInput}>
                  <Text style={styles.compactText}>{formData.execName || ''}</Text>
                </View>
                <Text style={styles.fieldLabel}>(Print Name)</Text>
              </View>
              
              {/* Title */}
              <View style={styles.approvalField}>
                <View style={styles.approvalInput}>
                  <Text style={styles.compactText}>{formData.execTitle || ''}</Text>
                </View>
                <Text style={styles.fieldLabel}>(Title)</Text>
              </View>
              
              {/* Date */}
              <View style={styles.approvalField}>
                <View style={styles.approvalInput}>
                  <Text style={styles.compactText}>{formData.execDate || ''}</Text>
                </View>
                <Text style={styles.fieldLabel}>Date</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Page>
  </Document>
);

// Function to generate and download PDF
export const generateHR1PDF = async (formData, logoUrl) => {
  try {
    const blob = await pdf(<HR1PDFDocument formData={formData} logoUrl={logoUrl} />).toBlob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'HR1_Form.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    return false;
  }
};

export default HR1PDFDocument;