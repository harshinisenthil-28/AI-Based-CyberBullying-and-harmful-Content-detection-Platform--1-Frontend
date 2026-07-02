import React, { useState, useRef } from 'react';
import { 
  MessageSquare, User, LogOut, Settings, AlertTriangle, 
  Camera, Save, ShieldAlert, CheckCircle2, RefreshCw, Bookmark, BookOpen
} from 'lucide-react';
import { COUNSELOR_RULES } from '../mockData';

export default function CounselorDashboard({ 
  user, 
  onLogout, 
  cases, 
  resolveCase, 
  messages, 
  updateProfile 
}) {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Settings states
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [age, setAge] = useState(user.age || '38');
  const [phone, setPhone] = useState(user.phone || '+91 97890 54321');
  const [address, setAddress] = useState(user.address || 'KCE Counseling Center, Coimbatore');

  const photoInputRef = useRef(null);

  // Statistics
  const pendingCasesCount = cases.filter(c => c.status === 'Pending').length;
  const totalCasesCount = cases.length;
  const resolvedCasesCount = cases.filter(c => c.status === 'Resolved').length;

  // Top 5 Flagged Persons (highest severity)
  const topFlaggedPersons = [
    { name: 'Thrisha', dept: 'CIVIL', incident: 'Threatening', severity: '95%', flags: 4 },
    { name: 'Rahul', dept: 'CSE', incident: 'Harassment', severity: '87%', flags: 5 },
    { name: 'Thejan', dept: 'IT', incident: 'Bullying', severity: '80%', flags: 3 },
    { name: 'Sneha', dept: 'Algorithm', incident: 'Exclusion', severity: '72%', flags: 2 },
    { name: 'Mouna', dept: 'CSE', incident: 'Mocking', severity: '47%', flags: 2 }
  ];

  // Action click handler
  const handleCaseAction = (caseId, decisionText) => {
    resolveCase(caseId, decisionText);
    alert('Noted');
    setActiveTab('pendingCases'); // Redirects back to Pending Cases
  };

  // Save changes settings
  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateProfile({ age, phone, address });
    alert('Changes Saved');
    setActiveTab('dashboard');
  };

  // Profile photo simulate folder click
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
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Counselor Workspace</span>
          </div>
        </div>

        <ul className="sidebar-nav-list" style={{ flexGrow: 1 }}>
          <li 
            onClick={() => setActiveTab('dashboard')} 
            className={`sidebar-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          >
            <BookOpen size={18} />
            <span>Dashboard</span>
          </li>
          <li 
            onClick={() => setActiveTab('pendingCases')} 
            className={`sidebar-nav-item ${activeTab === 'pendingCases' ? 'active' : ''}`}
          >
            <ShieldAlert size={18} />
            <span>Pending Cases ({pendingCasesCount})</span>
          </li>
          <li 
            onClick={() => setActiveTab('messages')} 
            className={`sidebar-nav-item ${activeTab === 'messages' ? 'active' : ''}`}
          >
            <MessageSquare size={18} />
            <span>Messages</span>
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
            <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Good Morning, {user.name}!</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Student Counselor • Cyber Safety Officer</p>
          </div>

          <div className="top-bar-icons">
            {/* Bell icon removed */}
            {/* Message/Email icon navigates to Messages */}
            <button 
              onClick={() => setActiveTab('messages')} 
              className="icon-badge-btn" 
              title="Messages"
            >
              <MessageSquare size={20} />
            </button>

            <div className="user-menu-trigger">
              {profilePhoto ? (
                <img src={profilePhoto} alt={user.name} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <div className="user-avatar-circle" style={{ background: 'var(--accent)' }}>MJ</div>
              )}
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'block' }}>{user.name}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Counselor</span>
              </div>
            </div>
          </div>
        </header>

        {/* Tab Selector */}
        
        {/* 1. Dashboard Main View */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Statistics Cards */}
            <div className="dashboard-grid">
              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ background: 'var(--warning-glow)', color: 'var(--warning)' }}>
                  <RefreshCw size={24} className="animate-spin-slow" />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>PENDING CASES</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800' }}>{pendingCasesCount}</span>
                </div>
              </div>

              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ background: 'var(--primary-glow)', color: 'var(--primary)' }}>
                  <Bookmark size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>TOTAL CASES</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800' }}>{totalCasesCount}</span>
                </div>
              </div>

              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ background: 'var(--success-glow)', color: 'var(--success)' }}>
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>RESOLVED CASES</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800' }}>{resolvedCasesCount}</span>
                </div>
              </div>
            </div>

            {/* Top 5 Flagged Persons Section (Replaces Pending Cases list on Main Dashboard) */}
            <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldAlert size={20} />
                <span>Top 5 Flagged Persons</span>
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '16px' }}>
                Students with the highest severity rates flagged by the content classification algorithms. Keep under close monitoring.
              </p>
              
              <div className="custom-table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Department</th>
                      <th>Incident Type</th>
                      <th>Highest Severity Rate</th>
                      <th>Flags Logged</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topFlaggedPersons.map((person, idx) => (
                      <tr key={idx}>
                        <td style={{ fontWeight: '600' }}>{person.name}</td>
                        <td>{person.dept}</td>
                        <td>{person.incident}</td>
                        <td style={{ fontWeight: 'bold', color: 'var(--danger)' }}>{person.severity}</td>
                        <td>
                          <span className="badge badge-danger">{person.flags} flags</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Counselor Rules & Guidance below dashboard */}
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle style={{ color: 'var(--primary)' }} />
                <span>Counselor Rules and Guidance</span>
              </h3>
              <ul style={{ listStyle: 'inside disc', fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' }}>
                {COUNSELOR_RULES.map((rule, idx) => (
                  <li key={idx} style={{ paddingLeft: '8px' }}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* 2. Pending Cases View */}
        {activeTab === 'pendingCases' && (
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Pending Cases & Incident Reviews</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
              Incidents requiring human analysis and resolution decision.
            </p>

            <div className="custom-table-container" style={{ marginBottom: '24px' }}>
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Class</th>
                    <th>Date</th>
                    <th>Severity</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((c) => (
                    <tr key={c.id}>
                      <td style={{ fontWeight: '600' }}>{c.studentName}</td>
                      <td>{c.className}</td>
                      <td>{c.date}</td>
                      <td style={{ fontWeight: 'bold', color: parseFloat(c.severity) > 50 ? 'var(--danger)' : 'var(--warning)' }}>
                        {c.severity}
                      </td>
                      <td>
                        <span className={`badge ${c.status === 'Resolved' ? 'badge-success' : 'badge-warning'}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Case Resolution Workflow - lists pending details and resolutions */}
            <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Incident Action Panel</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {cases.filter(c => c.status === 'Pending').map((c) => (
                <div key={c.id} className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid var(--danger)', background: 'var(--bg-tertiary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 'bold' }}>{c.studentName} ({c.className})</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>AI Score: {c.severity}</span>
                  </div>
                  <p style={{ fontStyle: 'italic', fontSize: '0.9rem', color: 'var(--text-secondary)', background: 'var(--bg-secondary)', padding: '12px', borderRadius: '6px', border: '1px solid var(--border-glass)', marginBottom: '16px' }}>
                    "{c.content}"
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    <button 
                      onClick={() => handleCaseAction(c.id, 'Solved')} 
                      className="btn btn-primary" 
                      style={{ fontSize: '0.8rem', padding: '6px 12px' }}
                    >
                      Solved and Mark as Resolved
                    </button>
                    <button 
                      onClick={() => handleCaseAction(c.id, 'Warning Issued')} 
                      className="btn btn-secondary" 
                      style={{ fontSize: '0.8rem', padding: '6px 12px', color: 'var(--warning)', borderColor: 'var(--warning)' }}
                    >
                      Warning and Mark as Resolved
                    </button>
                    <button 
                      onClick={() => handleCaseAction(c.id, 'Falsely Detected')} 
                      className="btn btn-secondary" 
                      style={{ fontSize: '0.8rem', padding: '6px 12px' }}
                    >
                      Falsely Detected
                    </button>
                    <button 
                      onClick={() => handleCaseAction(c.id, 'Report Issue')} 
                      className="btn btn-secondary" 
                      style={{ fontSize: '0.8rem', padding: '6px 12px', color: 'var(--danger)' }}
                    >
                      Report Issue
                    </button>
                  </div>
                </div>
              ))}
              {cases.filter(c => c.status === 'Pending').length === 0 && (
                <div style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                  No pending cases left. Excellent safety score!
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. Messages View */}
        {activeTab === 'messages' && (
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Incident Inquiries</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
              Messages forwarded from teachers for counselor support.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {messages.map((msg, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '16px', background: 'var(--bg-tertiary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>From: {msg.teacherName || 'Faculty Team'}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{msg.date || 'Today'}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Student: <span style={{ fontWeight: '600' }}>{msg.studentName}</span>
                  </p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginTop: '8px', padding: '8px', background: 'var(--bg-secondary)', borderRadius: '4px' }}>
                    {msg.content}
                  </p>
                </div>
              ))}
              {messages.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  No messages forwarded yet.
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. Settings View */}
        {activeTab === 'settings' && (
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Counselor Profile Information</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
              Manage personal records and credentials details.
            </p>

            <form onSubmit={handleSaveSettings}>
              {/* Profile Photo */}
              <div className="settings-avatar-section">
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Profile" className="settings-avatar-preview" />
                ) : (
                  <div className="settings-avatar-preview">MJ</div>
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
