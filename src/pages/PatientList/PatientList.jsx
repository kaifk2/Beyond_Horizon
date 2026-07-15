// PatientList page — view, search, and delete all patients

import { useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Trash2, Users, PlusCircle, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

import { usePatients } from '../../hooks/usePatients';
import SearchBar from '../../components/SearchBar/SearchBar';
import Modal from '../../components/Modal/Modal';
import Loader from '../../components/Loader/Loader';
import { formatDate } from '../../utils/formatters';
import { PATIENT_STATUS } from '../../utils/constants';

import './PatientList.css';

/**
 * Patient List page — displays all uploaded patient records in a table (desktop)
 * or cards (mobile), with search, view, and delete actions.
 */
export default function PatientList() {
  const navigate = useNavigate();
  const { patients, loading, deletePatient } = usePatients();
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null); // patient to delete

  // ─── Filtered list ────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    if (!searchTerm.trim()) return patients;
    const q = searchTerm.toLowerCase();
    return patients.filter(
      (p) =>
        p.fullName?.toLowerCase().includes(q) ||
        p.patientId?.toLowerCase().includes(q) ||
        p.phone?.includes(q) ||
        p.documentType?.toLowerCase().includes(q)
    );
  }, [patients, searchTerm]);

  // ─── Handlers ────────────────────────────────────────────────────────────
  const handleSearch = useCallback((term) => setSearchTerm(term), []);

  const handleView = (id) => navigate(`/patients/${id}`);

  const confirmDelete = (patient) => setDeleteTarget(patient);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deletePatient(deleteTarget.id);
      toast.success(`Patient "${deleteTarget.fullName}" deleted`);
    } catch {
      toast.error('Failed to delete patient');
    } finally {
      setDeleteTarget(null);
    }
  };

  // ─── Helpers ─────────────────────────────────────────────────────────────

  const getInitials = (name = '') =>
    name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  // ─── Render ───────────────────────────────────────────────────────────────

  if (loading) return <Loader message="Loading patients..." />;

  return (
    <div className="patient-list-page">
      {/* Header */}
      <div className="list-header">
        <div>
          <h1>Patient Records</h1>
          <p>Manage all uploaded patient documents</p>
        </div>
        <div className="list-header-actions">
          <button
            className="btn btn-primary"
            onClick={() => navigate('/upload')}
            id="add-patient-btn"
            aria-label="Upload new patient document"
          >
            <PlusCircle size={16} />
            Upload New Patient
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="list-toolbar">
        <div className="list-search">
          <SearchBar
            placeholder="Search by name, ID, phone..."
            onSearch={handleSearch}
          />
        </div>
        <span className="list-count" aria-live="polite">
          {filtered.length} of {patients.length} record{patients.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="empty-state" role="status">
          <div className="empty-state-icon" aria-hidden="true">
            <Users size={36} />
          </div>
          <h3>
            {searchTerm ? 'No matching patients found' : 'No patients yet'}
          </h3>
          <p>
            {searchTerm
              ? 'Try a different search term'
              : 'Upload your first patient document to get started'}
          </p>
          {!searchTerm && (
            <button
              className="btn btn-primary"
              onClick={() => navigate('/upload')}
              id="empty-upload-btn"
            >
              <PlusCircle size={16} />
              Upload Documents
            </button>
          )}
        </div>
      )}

      {/* ── Desktop Table ─────────────────────────────────────────────────── */}
      {filtered.length > 0 && (
        <div className="patient-table-wrap" role="region" aria-label="Patient records table">
          <table className="patient-table" aria-label="Patient records">
            <thead>
              <tr>
                <th scope="col">Patient</th>
                <th scope="col">Patient ID</th>
                <th scope="col">Date of Birth</th>
                <th scope="col">Phone</th>
                <th scope="col">Documents</th>
                <th scope="col">Status</th>
                <th scope="col">Date Added</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((patient) => (
                <tr key={patient.id}>
                  {/* Patient name + avatar */}
                  <td>
                    <div className="patient-name-cell">
                      <div
                        className="patient-avatar-sm"
                        aria-hidden="true"
                        title={patient.fullName}
                      >
                        {getInitials(patient.fullName)}
                      </div>
                      <div>
                        <div className="patient-name-text">{patient.fullName || '—'}</div>
                      </div>
                    </div>
                  </td>
                  <td>{patient.patientId || '—'}</td>
                  <td>{formatDate(patient.dob)}</td>
                  <td>+91 {patient.phone}</td>
                  <td>
                    <span className="docs-count-badge" aria-label={`${patient.documents?.length || 0} documents`}>
                      <FileText size={12} />
                      {patient.documents?.length || 0} file{patient.documents?.length !== 1 ? 's' : ''}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        patient.status === PATIENT_STATUS.UPLOADED
                          ? 'badge-success'
                          : 'badge-draft'
                      }`}
                    >
                      {patient.status === PATIENT_STATUS.UPLOADED ? '✓ Uploaded' : '✎ Draft'}
                    </span>
                  </td>
                  <td>{formatDate(patient.createdAt)}</td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="action-btn action-btn-view"
                        onClick={() => handleView(patient.id)}
                        aria-label={`View ${patient.fullName}`}
                        id={`view-btn-${patient.id}`}
                      >
                        <Eye size={14} />
                        View
                      </button>
                      <button
                        className="action-btn action-btn-delete"
                        onClick={() => confirmDelete(patient)}
                        aria-label={`Delete ${patient.fullName}`}
                        id={`delete-btn-${patient.id}`}
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Mobile Cards ──────────────────────────────────────────────────── */}
      {filtered.length > 0 && (
        <div className="patient-cards" role="list" aria-label="Patient records">
          {filtered.map((patient) => (
            <div key={patient.id} className="patient-card-item" role="listitem">
              <div className="patient-card-top">
                <div className="patient-avatar-sm" aria-hidden="true">
                  {getInitials(patient.fullName)}
                </div>
                <div className="patient-card-info">
                  <div className="patient-card-name">{patient.fullName}</div>
                  <div className="patient-card-meta">ID: {patient.patientId}</div>
                </div>
                <span
                  className={`badge ${
                    patient.status === PATIENT_STATUS.UPLOADED ? 'badge-success' : 'badge-draft'
                  }`}
                >
                  {patient.status === PATIENT_STATUS.UPLOADED ? 'Uploaded' : 'Draft'}
                </span>
              </div>

              <div className="patient-card-details">
                <div className="patient-card-detail-item">
                  <span className="patient-card-detail-label">DOB</span>
                  <span className="patient-card-detail-value">{formatDate(patient.dob)}</span>
                </div>
                <div className="patient-card-detail-item">
                  <span className="patient-card-detail-label">Phone</span>
                  <span className="patient-card-detail-value">+91 {patient.phone}</span>
                </div>
                <div className="patient-card-detail-item">
                  <span className="patient-card-detail-label">Documents</span>
                  <span className="patient-card-detail-value">{patient.documents?.length || 0} file(s)</span>
                </div>
                <div className="patient-card-detail-item">
                  <span className="patient-card-detail-label">Added</span>
                  <span className="patient-card-detail-value">{formatDate(patient.createdAt)}</span>
                </div>
              </div>

              <div className="patient-card-actions">
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => handleView(patient.id)}
                  style={{ flex: 1 }}
                  id={`mobile-view-btn-${patient.id}`}
                >
                  <Eye size={14} /> View
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => confirmDelete(patient)}
                  style={{ flex: 1 }}
                  id={`mobile-delete-btn-${patient.id}`}
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteTarget}
        title="Delete Patient Record"
        message={`Are you sure you want to delete "${deleteTarget?.fullName}"? This will permanently remove all their uploaded documents and cannot be undone.`}
        confirmLabel="Delete Patient"
        confirmVariant="danger"
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
