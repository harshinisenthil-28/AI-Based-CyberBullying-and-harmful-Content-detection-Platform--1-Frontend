import React, { useState, useRef } from 'react';
import { 
  User, LogOut, Settings, Camera, Save, 
  FileText, ShieldCheck, TrendingUp, AlertTriangle
} from 'lucide-react';

export default function PrincipalDashboard({ 
  user, 
  onLogout, 
  cases, 
  updateProfile 
}) {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Settings States
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [age, setAge] = useState(user.age || '55');
  const [phone, setPhone] = useState(user.phone || '+91 94440 98765');
  const [address, setAddress] = useState(user.address || 'KCE Principal Bungalow, Coimbatore');

  const photoInputRef = useRef(null);

  // Statistics
  const activeCasesCount = cases.filter(c => c.status === 'Pending').length;
  const totalCasesCount = cases.length;
  const campusSafetyScore = 91; // 91% Excellent!

  // Severity analysis table data: High to Low severity
  const severityRecords = [
    { name: 'Thrisha', dept: 'CIVIL C', severity: 95, status: 'Unresolved' },
    { name: 'Rahul', dept: 'CSE A', severity: 87, status: 'Unresolved' },
    { name: 'Thejan', dept: 'IT A', severity: 80, status: 'Resolved' },
    { name: 'Jaya She', dept: 'CSE B', severity: 85, status: 'Unresolved' },
    { name: 'Mouna', dept: 'CSE B', severity: 47, status: 'Unresolved' },
    { name: 'Aakil', dept: 'ECE C', severity: 22, status: 'Resolved' },
    { name: 'Asin', dept: 'IT A', severity: 4, status: 'Resolved' },
    { name: 'Sanjai', dept: 'ECE C', severity: 2, status: 'Resolved' }
  ].sort((a, b) => b.severity - a.severity);

  // Save changes settings
  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateProfile({ age, phone, address });
    alert('Changes Saved');
    setActiveTab('dashboard');
  };

  // Profile image simulator
  const triggerPhotoUpload = () => {
    if (photoInputRef.current) {
      photoInputRef.current.click();
    }
  };

  const handlePhotoSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfilePhoto(event.target.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">
          <span className="logo-k" style={{ fontSize: '1.8rem' }}>K</span>
          <div>
            <span style={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'block' }}>KCE SafeGuard</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Executive Workspace</span>
          </div>
        </div>

        <ul className="sidebar-nav-list" style={{ flexGrow: 1 }}>
          <li 
            onClick={() => setActiveTab('dashboard')} 
            className={`sidebar-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          >
            <TrendingUp size={18} />
            <span>Dashboard & Reports</span>
          </li>
          <li 
            onClick={() => setActiveTab('settings')} 
            className={`sidebar-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
          >
            <Settings size={18} />
            <span>Settings</span>
          </li>
        </ul>

        <button onClick={onLogout} className="btn btn-secondary sidebar-nav-item" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--danger)' }}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content Pane */}
      <main className="dashboard-main">
        {/* Top Navigation Bar */}
        <header className="dashboard-header">
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Good Morning, Dr. Krishnamurthy!</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Principal Office • Karpagam College of Engineering</p>
          </div>

          <div className="top-bar-icons">
            {/* Bell & Email icons removed */}
            <div className="user-menu-trigger">
              {profilePhoto ? (
                <img src={profilePhoto} alt={user.name} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <div className="user-avatar-circle" style={{ background: 'var(--primary)' }}>DK</div>
              )}
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'block' }}>Dr. Krishnamurthy</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Principal</span>
              </div>
            </div>
          </div>
        </header>

        {/* Tab Selection */}
        
        {/* 1. Dashboard Reports View */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Executive Status Cards */}
            <div className="dashboard-grid">
              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ background: 'var(--success-glow)', color: 'var(--success)' }}>
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>CAMPUS SAFETY SCORE</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--success)' }}>{campusSafetyScore}%</span>
                </div>
              </div>

              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ background: 'var(--danger-glow)', color: 'var(--danger)' }}>
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>UNRESOLVED INCIDENTS</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--danger)' }}>{activeCasesCount}</span>
                </div>
              </div>

              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ background: 'var(--primary-glow)', color: 'var(--primary)' }}>
                  <FileText size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>TOTAL CASES LOGGED</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800' }}>{totalCasesCount}</span>
                </div>
              </div>
            </div>

            {/* Severity Analysis Report Table (High to Low Severity) */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--danger)' }}>Detailed Severity Analysis Report</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
                Executive monitoring panel showing safety metrics for student content scanned on college systems, ranked from high to low severity.
              </p>

              <div className="custom-table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Department/Class</th>
                      <th>Severity Rate</th>
                      <th>Case Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {severityRecords.map((rec, idx) => (
                      <tr key={idx}>
                        <td style={{ fontWeight: '600' }}>{rec.name}</td>
                        <td>{rec.dept}</td>
                        <td style={{ fontWeight: 'bold', color: rec.severity > 50 ? 'var(--danger)' : 'var(--warning)' }}>
                          {rec.severity}%
                        </td>
                        <td>
                          <span className={`badge ${rec.status === 'Resolved' ? 'badge-success' : 'badge-danger'}`}>
                            {rec.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. Settings Tab */}
        {activeTab === 'settings' && (
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Principal Profile Information</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
              Modify security contact records.
            </p>

            <form onSubmit={handleSaveSettings}>
              {/* Profile Photo */}
              <div className="settings-avatar-section">
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Profile" className="settings-avatar-preview" />
                ) : (
                  <div className="settings-avatar-preview">DK</div>
                )}
                <div>
                  <button 
                    type="button" 
                    onClick={triggerPhotoUpload} 
                    className="btn btn-secondary"
                    style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                  >
                    <Camera size={16} />
                    <span>Change profile photo</span>
                  </button>
                  <input 
                    type="file" 
                    ref={photoInputRef} 
                    style={{ display: 'none' }} 
                    onChange={handlePhotoSelect}
                    accept="image/*"
                  />
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '6px' }}>JPG, PNG or WEBP. Max 2MB.</p>
                </div>
              </div>

              <div className="settings-grid">
                {/* Disabled name & email */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px' }}>Full Name</label>
                  <input type="text" className="form-input" value={user.name} disabled style={{ cursor: 'not-allowed', background: 'var(--bg-tertiary)' }} />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px' }}>Email Address</label>
                  <input type="email" className="form-input" value={user.email} disabled style={{ cursor: 'not-allowed', background: 'var(--bg-tertiary)' }} />
                </div>

                {/* Additional fields age, phone, address */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>Age</label>
                  <input type="number" className="form-input" value={age} onChange={(e) => setAge(e.target.value)} required />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>Phone Number</label>
                  <input type="text" className="form-input" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>Address</label>
                  <input type="text" className="form-input" value={address} onChange={(e) => setAddress(e.target.value)} required />
                </div>
              </div>

              {/* Note: SMS alerts option removed */}

              <div style={{ marginTop: '32px', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button 
                  type="button" 
                  onClick={() => setActiveTab('dashboard')} 
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <Save size={16} />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
