import React, { useState, useRef } from 'react';
import { 
  MessageSquare, FileText, CheckCircle2, User, LogOut, 
  UploadCloud, Send, ShieldAlert, BookOpen, Settings, AlertTriangle, 
  Paperclip, Camera, Save, Eye, EyeOff, PlusCircle, Check, ArrowRight
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function TeacherDashboard({ 
  user, 
  onLogout, 
  tasks, 
  hiddenTasks, 
  publishHiddenTask, 
  createNewTask, 
  submissions, 
  forwardSubmissionToCounselor, 
  messages, 
  forwardMessageToCounselor, 
  updateProfile 
}) {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Create Task states
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [newTaskClass, setNewTaskClass] = useState('CSE A');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  // Filter for submissions
  const [submissionFilter, setSubmissionFilter] = useState('All'); // 'All' | 'Flagged' | 'Safe'

  // Settings states
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [age, setAge] = useState(user.age || '42');
  const [phone, setPhone] = useState(user.phone || '+91 94432 12345');
  const [address, setAddress] = useState(user.address || 'KCE Staff Quarters, Coimbatore');

  const fileInputRef = useRef(null);
  const photoInputRef = useRef(null);

  // 1. Chart Data
  // Submission Analytics
  const totalTasksCount = tasks.length + hiddenTasks.filter(t => t.visible).length;
  const totalSubsCount = submissions.length;
  const flaggedCount = submissions.filter(s => s.flagStatus === 'Flagged').length;

  const submissionAnalyticsData = [
    { name: 'Total Tasks', count: totalTasksCount },
    { name: 'Total Submissions', count: totalSubsCount },
    { name: 'Flagged Content', count: flaggedCount }
  ];

  // Class Task Completion
  const classCompletionData = [
    { name: 'CSE A', completionRate: 85 },
    { name: 'IYB', completionRate: 70 },
    { name: 'AD C', completionRate: 92 },
    { name: 'ECE C', completionRate: 64 }
  ];

  // Drag and Drop helpers for Create Task
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  // Submit Create Task
  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle || !newTaskDueDate) {
      alert('Please fill out Title and Due Date.');
      return;
    }

    createNewTask({
      title: newTaskTitle,
      desc: newTaskDesc,
      dueDate: newTaskDueDate,
      targetClass: newTaskClass,
      fileName: uploadedFile ? uploadedFile.name : ''
    });

    alert('Task Submitted');
    // Reset Form
    setNewTaskTitle('');
    setNewTaskDesc('');
    setNewTaskDueDate('');
    setUploadedFile(null);
    setActiveTab('dashboard'); // Redirect to dashboard
  };

  // Forward submission to counselor
  const handleForwardSubmission = (sub) => {
    forwardSubmissionToCounselor(sub);
    alert('Case successfully forwarded to Counselor.');
  };

  // Forward message to counselor
  const handleForwardMessage = (msg) => {
    forwardMessageToCounselor(msg);
    alert('Message content successfully forwarded to Counselor.');
  };

  // Save changes settings
  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateProfile({ age, phone, address });
    alert('Changes Saved');
    setActiveTab('dashboard');
  };

  // Simulate Photo Folder Open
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
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Faculty Workspace</span>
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
            onClick={() => setActiveTab('createTask')} 
            className={`sidebar-nav-item ${activeTab === 'createTask' ? 'active' : ''}`}
          >
            <PlusCircle size={18} />
            <span>Create Task</span>
          </li>
          <li 
            onClick={() => setActiveTab('submissions')} 
            className={`sidebar-nav-item ${activeTab === 'submissions' ? 'active' : ''}`}
          >
            <CheckCircle2 size={18} />
            <span>Student Submissions</span>
          </li>
          <li 
            onClick={() => setActiveTab('messages')} 
            className={`sidebar-nav-item ${activeTab === 'messages' ? 'active' : ''}`}
          >
            <MessageSquare size={18} />
            <span>Student Messages</span>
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
            <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Good Morning, Prof. Kumar!</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>CS Department • Safeguard Analyst</p>
          </div>

          <div className="top-bar-icons">
            {/* Notification bell removed */}
            {/* Email/Message icon navigates to Student Messages */}
            <button 
              onClick={() => setActiveTab('messages')} 
              className="icon-badge-btn" 
              title="Student Messages"
            >
              <MessageSquare size={20} />
            </button>

            <div className="user-menu-trigger">
              {profilePhoto ? (
                <img src={profilePhoto} alt={user.name} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <div className="user-avatar-circle" style={{ background: 'var(--primary)' }}>AK</div>
              )}
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'block' }}>{user.name}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Instructor</span>
              </div>
            </div>
          </div>
        </header>

        {/* Tab Selection */}
        
        {/* 1. Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Top Stat Cards */}
            <div className="dashboard-grid">
              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ background: 'var(--primary-glow)', color: 'var(--primary)' }}>
                  <FileText size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>TOTAL TASKS</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800' }}>{totalTasksCount}</span>
                </div>
              </div>

              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ background: 'var(--success-glow)', color: 'var(--success)' }}>
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>TOTAL SUBMISSIONS</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800' }}>{totalSubsCount}</span>
                </div>
              </div>

              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ background: 'var(--danger-glow)', color: 'var(--danger)' }}>
                  <ShieldAlert size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>FLAGGED CONTENT</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--danger)' }}>{flaggedCount}</span>
                </div>
              </div>
            </div>

            {/* Graphs Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
              
              {/* Submission Analytics Graph */}
              <div className="glass-panel chart-card">
                <h3 style={{ fontSize: '1rem', marginBottom: '16px' }}>Submission Analytics</h3>
                <div style={{ width: '100%', height: 240 }}>
                  <ResponsiveContainer>
                    <BarChart data={submissionAnalyticsData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Class Task Completion Graph */}
              <div className="glass-panel chart-card">
                <h3 style={{ fontSize: '1rem', marginBottom: '16px' }}>Class Task Completion (%)</h3>
                <div style={{ width: '100%', height: 240 }}>
                  <ResponsiveContainer>
                    <BarChart data={classCompletionData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Bar dataKey="completionRate" fill="var(--accent)" radius={[4, 4, 0, 0]} barSize={40} name="Completion Rate (%)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Hidden Task Management (Replaces Recent Student Submissions) */}
            <div className="glass-panel" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.1rem' }}>Hidden Task Management</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tasks hidden from students until published</span>
              </div>

              <div className="custom-table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Task Title</th>
                      <th>Reference File</th>
                      <th>Visible to Students</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hiddenTasks.map(task => (
                      <tr key={task.id}>
                        <td style={{ fontWeight: '600' }}>{task.title}</td>
                        <td>{task.file}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {task.visible ? (
                              <span style={{ color: 'var(--success)', display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}>
                                <Eye size={16} /> Yes
                              </span>
                            ) : (
                              <span style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}>
                                <EyeOff size={16} /> No (Hidden)
                              </span>
                            )}
                          </div>
                        </td>
                        <td>
                          {task.visible ? (
                            <span style={{ fontSize: '0.85rem', color: 'var(--success)', fontWeight: '500' }}>Published</span>
                          ) : (
                            <button 
                              onClick={() => publishHiddenTask(task.id)}
                              className="btn btn-secondary" 
                              style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                              title="Publish Task"
                            >
                              <Eye size={14} />
                              <span>Publish</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                    {hiddenTasks.length === 0 && (
                      <tr>
                        <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)' }}>
                          No hidden tasks.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. Create Task Tab */}
        {activeTab === 'createTask' && (
          <div className="glass-panel" style={{ padding: '32px', maxWidth: '640px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Create New Assignment</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
              Publish a new task with safety monitors active.
            </p>

            <form onSubmit={handleCreateTask}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Task Title *
                </label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="eg. Data Structures Assignment-Week4" 
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Description
                </label>
                <textarea 
                  className="form-input" 
                  rows="4" 
                  placeholder="Describe the Task Requirements, objectives and evaluation..."
                  value={newTaskDesc}
                  onChange={(e) => setNewTaskDesc(e.target.value)}
                ></textarea>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    Due Date *
                  </label>
                  <input 
                    type="date" 
                    className="form-input" 
                    value={newTaskDueDate}
                    onChange={(e) => setNewTaskDueDate(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    Class Selection
                  </label>
                  <select 
                    className="form-input"
                    value={newTaskClass}
                    onChange={(e) => setNewTaskClass(e.target.value)}
                  >
                    <option value="CSE A">CSE A</option>
                    <option value="IYB">IYB</option>
                    <option value="AD C">AD C</option>
                    <option value="ECE C">ECE C</option>
                  </select>
                </div>
              </div>

              {/* Drag and Drop Reference File */}
              <div style={{ marginBottom: '28px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Upload Reference File (Optional)
                </label>
                <div 
                  className={`drag-drop-zone ${dragActive ? 'active' : ''}`}
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current.click()}
                >
                  <UploadCloud size={32} style={{ color: 'var(--primary)' }} />
                  <div>
                    <p style={{ fontSize: '0.85rem', fontWeight: '500' }}>Drag & drop or click to upload</p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>PDF, DOC up to 20MB</p>
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    style={{ display: 'none' }} 
                    onChange={handleFileSelect}
                    accept=".pdf,.doc,.docx,.zip"
                  />
                </div>
                {uploadedFile && (
                  <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.85rem' }}>
                    <FileText size={16} style={{ color: 'var(--primary)' }} />
                    <span style={{ fontWeight: 'bold' }}>{uploadedFile.name}</span>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button 
                  type="button" 
                  onClick={() => setActiveTab('dashboard')} 
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Task
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 3. Student Submissions Tab */}
        {activeTab === 'submissions' && (
          <div className="glass-panel" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '1.4rem' }}>Student Submissions</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>AI-analyzed submissions with flag status filter.</p>
              </div>
              
              {/* Filter Tabs - ALL filter has professional UI styling */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  onClick={() => setSubmissionFilter('All')} 
                  className={`btn ${submissionFilter === 'All' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ borderRadius: '20px', padding: '6px 16px', fontSize: '0.85rem' }}
                >
                  All Submissions ({submissions.length})
                </button>
                <button 
                  onClick={() => setSubmissionFilter('Flagged')} 
                  className={`btn ${submissionFilter === 'Flagged' ? 'btn-danger' : 'btn-secondary'}`}
                  style={{ borderRadius: '20px', padding: '6px 16px', fontSize: '0.85rem' }}
                >
                  Flagged Only ({submissions.filter(s => s.flagStatus === 'Flagged').length})
                </button>
                <button 
                  onClick={() => setSubmissionFilter('Safe')} 
                  className={`btn ${submissionFilter === 'Safe' ? 'btn-secondary' : 'btn-secondary'}`}
                  style={{ borderRadius: '20px', padding: '6px 16px', fontSize: '0.85rem', borderColor: submissionFilter === 'Safe' ? 'var(--success)' : '' }}
                >
                  Safe Only ({submissions.filter(s => s.flagStatus === 'Safe').length})
                </button>
              </div>
            </div>

            <div className="custom-table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>File</th>
                    <th>AI Flag</th>
                    <th>Severity Score</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions
                    .filter(s => {
                      if (submissionFilter === 'All') return true;
                      return s.flagStatus === submissionFilter;
                    })
                    .map(sub => (
                      <tr key={sub.id}>
                        <td style={{ fontWeight: '600' }}>{sub.studentName}</td>
                        <td>
                          <span style={{ textDecoration: 'underline', color: 'var(--primary)', cursor: 'pointer' }}>
                            {sub.fileName}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${sub.flagStatus === 'Flagged' ? 'badge-danger' : 'badge-success'}`}>
                            {sub.flagStatus}
                          </span>
                        </td>
                        <td style={{ fontWeight: 'bold', color: sub.severityScore > 50 ? 'var(--danger)' : 'inherit' }}>
                          {sub.severityScore}%
                        </td>
                        <td>
                          {sub.flagStatus === 'Flagged' ? (
                            <button 
                              onClick={() => handleForwardSubmission(sub)}
                              className="btn btn-danger" 
                              style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                            >
                              <span>Forward to Counselor</span>
                              <ArrowRight size={14} />
                            </button>
                          ) : (
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No action required</span>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. Student Messages Tab */}
        {activeTab === 'messages' && (
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Student Messages & Inquiries</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
              Messages submitted by students asking questions. Flagged communication can be forwarded to counseling.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {messages.map(msg => (
                <div key={msg.id} className="glass-panel" style={{ padding: '20px', background: 'var(--bg-tertiary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="user-avatar-circle" style={{ background: 'var(--accent)' }}>
                        {msg.studentName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>{msg.studentName}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Subject: {msg.subject}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{msg.date}</span>
                  </div>

                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.5', background: 'var(--bg-secondary)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-glass)', marginBottom: '16px' }}>
                    "{msg.content}"
                  </p>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                      onClick={() => alert(`Replied to ${msg.studentName}`)} 
                      className="btn btn-primary" 
                      style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    >
                      Reply
                    </button>
                    <button 
                      onClick={() => handleForwardMessage(msg)}
                      className="btn btn-secondary" 
                      style={{ padding: '6px 12px', fontSize: '0.8rem', color: 'var(--danger)' }}
                    >
                      Forward to Counselor
                    </button>
                  </div>
                </div>
              ))}
              {messages.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  No messages received.
                </div>
              )}
            </div>
          </div>
        )}

        {/* 5. Settings Tab */}
        {activeTab === 'settings' && (
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Teacher Profile Information</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
              Manage personal contact details and photo credentials.
            </p>

            <form onSubmit={handleSaveSettings}>
              {/* Profile Photo */}
              <div className="settings-avatar-section">
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Profile" className="settings-avatar-preview" />
                ) : (
                  <div className="settings-avatar-preview">AK</div>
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

              {/* Note: SMS notifications option removed */}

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
