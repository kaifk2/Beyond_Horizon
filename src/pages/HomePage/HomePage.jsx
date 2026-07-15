// HomePage — landing / dashboard page with stats and quick actions

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Upload, FileText, TrendingUp, PlusCircle, Eye } from 'lucide-react';
import { getAll } from '../../services/patientService';
import { PATIENT_STATUS } from '../../utils/constants';
import './HomePage.css';

/**
 * Home / Dashboard page — shows stats and quick navigation
 */
export default function HomePage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, uploaded: 0, drafts: 0, documents: 0 });

  useEffect(() => {
    getAll().then((patients) => {
      const uploaded = patients.filter((p) => p.status === PATIENT_STATUS.UPLOADED).length;
      const drafts = patients.filter((p) => p.status === PATIENT_STATUS.DRAFT).length;
      const documents = patients.reduce((sum, p) => sum + (p.documents?.length || 0), 0);
      setStats({ total: patients.length, uploaded, drafts, documents });
    });
  }, []);

  const STAT_CARDS = [
    { icon: Users, label: 'Total Patients', value: stats.total, color: 'blue' },
    { icon: Upload, label: 'Uploaded Records', value: stats.uploaded, color: 'green' },
    { icon: FileText, label: 'Total Documents', value: stats.documents, color: 'purple' },
    { icon: TrendingUp, label: 'Drafts', value: stats.drafts, color: 'orange' },
  ];

  return (
    <div className="home-page">
      {/* Welcome Banner */}
      <div className="home-banner">
        <div className="home-banner-content">
          <h1>Welcome back, Tom! 👋</h1>
          <p>Manage and upload patient medical documents securely in one place.</p>
          <div className="home-banner-actions">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => navigate('/upload')}
              id="home-upload-btn"
            >
              <Upload size={18} />
              Upload Documents
            </button>
            <button
              className="btn btn-outline btn-lg"
              onClick={() => navigate('/patients')}
              id="home-view-btn"
              style={{ background: 'rgba(255,255,255,0.15)', borderColor: 'rgba(255,255,255,0.6)', color: 'white' }}
            >
              <Eye size={18} />
              View All Records
            </button>
          </div>
        </div>
        <div className="home-banner-decoration" aria-hidden="true">
          <div className="banner-blob" />
        </div>
      </div>

      {/* Stat Cards */}
      <div className="home-stats">
        {STAT_CARDS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={`stat-card stat-card-${stat.color}`}>
              <div className="stat-card-icon" aria-hidden="true">
                <Icon size={24} />
              </div>
              <div className="stat-card-content">
                <div className="stat-card-value">{stat.value}</div>
                <div className="stat-card-label">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="home-quick-actions">
        <h2 className="home-section-title">Quick Actions</h2>
        <div className="quick-actions-grid">
          <button
            className="quick-action-card"
            onClick={() => navigate('/upload')}
            id="quick-upload-btn"
          >
            <div className="quick-action-icon blue" aria-hidden="true">
              <Upload size={28} />
            </div>
            <div className="quick-action-title">Upload Patient Document</div>
            <div className="quick-action-desc">Upload and manage medical records securely</div>
          </button>

          <button
            className="quick-action-card"
            onClick={() => navigate('/patients')}
            id="quick-patients-btn"
          >
            <div className="quick-action-icon green" aria-hidden="true">
              <Users size={28} />
            </div>
            <div className="quick-action-title">View All Patients</div>
            <div className="quick-action-desc">Browse, search, and manage patient records</div>
          </button>

          <button
            className="quick-action-card"
            onClick={() => navigate('/upload')}
            id="quick-new-btn"
          >
            <div className="quick-action-icon purple" aria-hidden="true">
              <PlusCircle size={28} />
            </div>
            <div className="quick-action-title">New Patient Entry</div>
            <div className="quick-action-desc">Add a new patient with documents</div>
          </button>
        </div>
      </div>
    </div>
  );
}
