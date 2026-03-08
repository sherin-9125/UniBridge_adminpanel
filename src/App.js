import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  Users, FileText, Shield, X, AlertTriangle, 
  LayoutDashboard, TrendingUp, Trash2, ExternalLink, Download, Upload, Star
} from 'lucide-react';

export default function App() {
  // 1. STATES
  const [view, setView] = useState('dashboard');
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);
  const [users, setUsers] = useState([]);
  const [notes, setNotes] = useState([]);
  const [reports, setReports] = useState([]);

  // 2. FUNCTIONS
  const deleteNote = async (id) => {
    if (window.confirm("As Team Lead, are you sure you want to permanently remove this resource?")) {
      try {
        await axios.delete(`http://localhost:8080/api/resources/${id}`);
        const noteRes = await axios.get('http://localhost:8080/api/resources');
        setNotes(noteRes.data); 
      } catch (err) {
        console.error("Delete failed:", err);
      }
    }
  };

  const deleteReport = async (id) => {
    if (window.confirm("Dismiss this report?")) {
      try {
        await axios.delete(`http://localhost:8080/api/reports/${id}`);
        const reportRes = await axios.get('http://localhost:8080/api/reports');
        setReports(reportRes.data);
      } catch (err) {
        console.error("Report delete failed:", err);
      }
    }
  };

  // 3. FETCH DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userRes = await axios.get('http://localhost:8080/api/users');
        setUsers(userRes.data);
        
        const noteRes = await axios.get('http://localhost:8080/api/resources');
        setNotes(noteRes.data);

        const reportRes = await axios.get('http://localhost:8080/api/reports');
        setReports(reportRes.data);
      } catch (err) {
        console.error("Connection failed. Is Backend running?");
      }
    };
    fetchData();
  }, []);

  // 4. STYLES
  const styles = {
    wrapper: { display: 'flex', minHeight: '100vh', backgroundColor: '#0B1220', color: 'white', fontFamily: 'Inter, sans-serif' },
    sidebar: { width: '260px', backgroundColor: '#0F172A', borderRight: '1px solid #1F2937', padding: '40px 20px', display: 'flex', flexDirection: 'column', gap: '10px', position: 'fixed', height: '100vh' },
    mainContent: { marginLeft: '260px', flex: 1, padding: '60px' },
    navBtn: { display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px', borderRadius: '16px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', width: '100%', textAlign: 'left', transition: '0.2s' },
    card: { backgroundColor: '#111827', padding: '25px', borderRadius: '24px', border: '1px solid #1F2937' },
    table: { width: '100%', borderCollapse: 'separate', borderSpacing: '0 10px' },
    tr: { backgroundColor: '#111827' },
    td: { padding: '25px', borderTop: '1px solid #1F2937', borderBottom: '1px solid #1F2937' },
    modalOverlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, backdropFilter: 'blur(10px)' },
    modalBox: { backgroundColor: '#111827', padding: '40px', borderRadius: '40px', width: '450px', position: 'relative', border: '1px solid #22D3EE33' },
    statBox: { backgroundColor: '#0B1220', padding: '15px', borderRadius: '20px', textAlign: 'center' }
  };

  return (
    <div style={styles.wrapper}>
      {/* SIDEBAR NAVIGATION */}
      <div style={styles.sidebar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '50px' }}>
          <Shield color="#22D3EE" size={32} />
          <h2 style={{ fontSize: '20px', fontWeight: '900', color: '#22D3EE', letterSpacing: '1px' }}>UNIBRIDGE</h2>
        </div>
        {[
          { id: 'dashboard', icon: <LayoutDashboard size={20}/>, label: 'DASHBOARD' },
          { id: 'users', icon: <Users size={20}/>, label: 'USERS' },
          { id: 'notes', icon: <FileText size={20}/>, label: 'RESOURCES' },
          { id: 'reports', icon: <AlertTriangle size={20}/>, label: 'REPORTS' }
        ].map(item => (
          <button 
            key={item.id} 
            onClick={() => setView(item.id)} 
            style={{ 
              ...styles.navBtn, 
              backgroundColor: view === item.id ? '#22D3EE' : 'transparent', 
              color: view === item.id ? '#0B1220' : '#94A3B8' 
            }}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </div>

      {/* MAIN PANEL */}
      <div style={styles.mainContent}>
        <h1 style={{ fontSize: '36px', fontWeight: '900', marginBottom: '40px' }}>{view.toUpperCase()}</h1>

        {/* DASHBOARD VIEW */}
        {view === 'dashboard' && (
          <div style={{ ...styles.card, height: '400px' }}>
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={18} color="#22D3EE"/> Platform Analytics
            </h3>
            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={[{n: 'Start', u: 0, r: 0}, {n: 'Live', u: users.length, r: notes.length}]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                <XAxis dataKey="n" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1F2937' }} />
                <Area type="monotone" dataKey="u" stroke="#22D3EE" fill="#22D3EE22" name="Total Users" />
                <Area type="monotone" dataKey="r" stroke="#FACC15" fill="#FACC1522" name="Total Notes" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* USERS TABLE */}
        {view === 'users' && (
          <table style={styles.table}>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={styles.tr}>
                  <td style={{ ...styles.td, borderLeft: '1px solid #1F2937', borderTopLeftRadius: '20px', borderBottomLeftRadius: '20px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{u.name}</div>
                  </td>
                  <td style={{ ...styles.td, textAlign: 'right', borderRight: '1px solid #1F2937', borderTopRightRadius: '20px', borderBottomRightRadius: '20px' }}>
                    <button onClick={() => setSelectedUser(u)} style={{ background: '#22D3EE11', border: '1px solid #22D3EE', color: '#22D3EE', padding: '10px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                      More Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* RESOURCES TABLE */}
        {view === 'notes' && (
          <table style={styles.table}>
            <tbody>
              {notes.map(n => (
                <tr key={n.id} style={styles.tr}>
                  <td style={{ ...styles.td, borderLeft: '1px solid #1F2937', borderTopLeftRadius: '20px', borderBottomLeftRadius: '20px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{n.title}</div>
                    <div style={{ fontSize: '12px', color: '#64748B' }}>{n.subject}</div>
                  </td>
                  <td style={{ ...styles.td, textAlign: 'right', borderRight: '1px solid #1F2937', borderTopRightRadius: '20px', borderBottomRightRadius: '20px' }}>
                    <button onClick={() => setSelectedNote(n)} style={{ background: '#FACC1511', border: '1px solid #FACC15', color: '#FACC15', padding: '10px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                      Info
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* REPORTS TABLE */}
        {view === 'reports' && (
          <table style={styles.table}>
            <thead>
              <tr style={{ color: '#64748B', textAlign: 'left', fontSize: '12px' }}>
                <th style={{ padding: '0 25px' }}>REPORT ID</th>
                <th style={{ padding: '0 25px' }}>CATEGORY</th>
                <th style={{ padding: '0 25px' }}>DESCRIPTION</th>
                <th style={{ textAlign: 'right', padding: '0 25px' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {reports.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '40px', color: '#64748B' }}>
                    No reports found in the database.
                  </td>
                </tr>
              ) : (
                reports.map(r => (
                  <tr key={r.id} style={styles.tr}>
                    <td style={{ ...styles.td, borderLeft: '1px solid #1F2937', borderTopLeftRadius: '20px', borderBottomLeftRadius: '20px' }}>
                      <div style={{ fontWeight: 'bold', color: '#64748B' }}>#{r.id}</div>
                    </td>
                    <td style={{ ...styles.td, color: '#EF4444', fontWeight: 'bold' }}>{r.category}</td>
                    <td style={styles.td}>{r.description}</td>
                    <td style={{ ...styles.td, textAlign: 'right', borderRight: '1px solid #1F2937', borderTopRightRadius: '20px', borderBottomRightRadius: '20px' }}>
                      <button 
                        onClick={() => deleteReport(r.id)} 
                        style={{ background: '#EF444411', border: '1px solid #EF4444', color: '#EF4444', padding: '8px 15px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        Dismiss
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}

        {/* USER DETAILS MODAL - UPLOADS/DOWNLOADS RESTORED */}
        {selectedUser && (
          <div style={styles.modalOverlay}>
            <div style={styles.modalBox}>
              <button onClick={() => setSelectedUser(null)} style={{ position: 'absolute', top: '25px', right: '25px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X/></button>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '25px' }}>
                <img 
                  src={`https://api.dicebear.com/7.x/bottts/svg?seed=${selectedUser.name}&backgroundColor=22D3EE`} 
                  alt="profile" 
                  style={{ width: '70px', height: '70px', borderRadius: '20px', border: '2px solid #22D3EE33', backgroundColor: '#0B1220' }}
                />
                <div>
                  <h2 style={{ fontSize: '28px', fontWeight: '900', marginBottom: '5px' }}>{selectedUser.name}</h2>
                  <p style={{ color: '#22D3EE', fontSize: '14px' }}>{selectedUser.department || 'Student'} | {selectedUser.year || 'N/A'}</p>
                </div>
              </div>

              {/* RESTORED STATS GRID */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                <div style={styles.statBox}>
                  <Upload size={16} color="#22D3EE" style={{marginBottom: '5px'}}/>
                  <p style={{ color: '#64748B', fontSize: '10px' }}>UPLOADS</p>
                  <p style={{ fontWeight: 'bold', fontSize: '18px' }}>{selectedUser.uploadsCount || 0}</p>
                </div>
                <div style={styles.statBox}>
                  <Download size={16} color="#FACC15" style={{marginBottom: '5px'}}/>
                  <p style={{ color: '#64748B', fontSize: '10px' }}>DOWNLOADS</p>
                  <p style={{ fontWeight: 'bold', fontSize: '18px' }}>{selectedUser.downloadsCount || 0}</p>
                </div>
              </div>

              <div style={{ backgroundColor: '#0B1220', padding: '20px', borderRadius: '24px' }}>
                <p style={{ color: '#64748B', fontSize: '12px' }}>USER ID: #{selectedUser.id}</p>
                <p style={{ color: '#64748B', fontSize: '12px', marginTop: '10px' }}>ROLE: {selectedUser.role || 'Member'}</p>
              </div>
            </div>
          </div>
        )}

        {/* RESOURCE INFO MODAL */}
        {selectedNote && (
          <div style={styles.modalOverlay}>
            <div style={styles.modalBox}>
              <button onClick={() => setSelectedNote(null)} style={{ position: 'absolute', top: '25px', right: '25px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X/></button>
              <h2 style={{ fontSize: '28px', fontWeight: '900', color: '#FACC15', marginBottom: '5px' }}>{selectedNote.title || "Untitled"}</h2>
              <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '20px' }}>{selectedNote.subject} | {selectedNote.category || 'General'}</p>

              <div style={{ backgroundColor: '#0B1220', padding: '20px', borderRadius: '24px', marginBottom: '20px' }}>
                <p style={{ color: '#FACC15', fontSize: '10px', fontWeight: 'bold', marginBottom: '8px' }}>DESCRIPTION</p>
                <p style={{ fontSize: '14px', lineHeight: '1.6' }}>{selectedNote.description || "Resource shared for academic exchange."}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                <div style={styles.statBox}>
                  <Star size={16} color="#FACC15" style={{marginBottom: '5px'}}/>
                  <p style={{ color: '#64748B', fontSize: '10px' }}>RATING</p>
                  <p style={{ fontWeight: 'bold' }}>{selectedNote.ratingAvg || selectedNote.rating || 'N/A'}</p>
                </div>
                <div style={styles.statBox}>
                  <button 
                    onClick={() => deleteNote(selectedNote.id)}
                    style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}
                  >
                    <Trash2 size={20} />
                    <p style={{ fontSize: '10px', marginTop: '5px', fontWeight: 'bold' }}>DELETE NOTE</p>
                  </button>
                </div>
              </div>

              <a href={`http://localhost:8080/api/files/${selectedNote.filePath}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', textAlign: 'center', padding: '18px', backgroundColor: '#FACC15', color: '#0B1220', borderRadius: '18px', fontWeight: '900', textDecoration: 'none' }}>
                <ExternalLink size={20} /> VIEW DOCUMENT
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}