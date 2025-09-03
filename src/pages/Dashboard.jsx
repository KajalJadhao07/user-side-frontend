import React from "react";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtext">Monitor your credit score and loan applications</p>
      </div>
      <div className="dashboard-grid">
        <div className="dashboard-card credit-score-card">
          <h2 className="dashboard-card-title">Credit Score Analysis</h2>
          <p className="dashboard-card-desc" style={{opacity:0.7, marginTop:'8px', marginBottom:'24px'}}>Your current credit standing</p>
          <div className="credit-speedometer">
            {/* Simple SVG speedometer for credit score out of 900 */}
            <svg width="180" height="100" viewBox="0 0 180 100">
              <path d="M20,90 A70,70 0 0,1 160,90" fill="none" stroke="#eee" strokeWidth="16" />
              <path d="M20,90 A70,70 0 0,1 160,90" fill="none" stroke="#a78bfa" strokeWidth="16" strokeDasharray="140" strokeDashoffset="30" />
              {/* Needle */}
              <line x1="90" y1="90" x2="135" y2="45" stroke="#a78bfa" strokeWidth="4" />
              <circle cx="90" cy="90" r="7" fill="#a78bfa" />
            </svg>
          </div>
          <div className="credit-score-value" style={{textAlign:'center', fontSize:'2.5rem', fontWeight:'700', color:'#a78bfa', marginTop:'-8px'}}>745</div>
          <div className="credit-score-status" style={{textAlign:'center', marginTop:'4px'}}>
            <span className="credit-score-badge" style={{background:'#ede9fe', color:'#7c3aed', borderRadius:'12px', padding:'4px 16px', fontWeight:'500', fontSize:'1rem'}}>Good</span>
          </div>
        </div>
        <div className="dashboard-card document-verification-card">
          <h2 className="dashboard-card-title">Document Verification</h2>
          <p className="dashboard-card-desc" style={{opacity:0.7, marginTop:'8px', marginBottom:'24px'}}>Complete your profile for better loan terms</p>
          <div className="verification-list">
            <div className="verification-item">
              <span>Aadhar Verification</span>
              <span className="verification-status verified">Verified</span>
            </div>
            <div className="verification-item">
              <span>PAN Card</span>
              <span className="verification-status verified">Verified</span>
            </div>
            <div className="verification-item">
              <span>Income Statement</span>
              <span className="verification-status verified">Verified</span>
            </div>
          </div>
          <div className="verification-upload">
            <button className="verification-upload-btn">Upload New Document</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
