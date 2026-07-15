// PatientDetails page — view, download, and delete a patient's documents

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

import FileCard from '../../components/FileCard/FileCard';
import Modal from '../../components/Modal/Modal';
import Loader from '../../components/Loader/Loader';
import { getById, remove, removeDocument } from '../../services/patientService';
import { formatDate } from '../../utils/formatters';
import { PATIENT_STATUS } from '../../utils/constants';

import './PatientDetails.css';

/**
 * Patient Details page — shows full patient info and all uploaded documents
 * with download and delete capability per document, and delete whole patient.
 */
export default function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deletePatientModal, setDeletePatientModal] = useState(false);
  const [deleteDocTarget, setDeleteDocTarget] = useState(null);

  // ─── Load patient ────────────────────────────────────────────────────────

  useEffect(() => {
    setLoading(true);
    getById(id)
      .then(setPatient)
      .catch(() => {
        toast.error('Patient not found');
        navigate('/patients');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  // ─── Handlers ─────────────────────────────────────────────────────────────

  const handleDeletePatient = async () => {
    try {
      await remove(id);
      toast.success(`Patient "${patient.fullName}" deleted successfully`);
      navigate('/patients');
    } catch {
      toast.error('Failed to delete patient');
    }
  };

  const handleDeleteDocument = async () => {
    if (!deleteDocTarget) return;
    try {
      const updated = await removeDocument(id, deleteDocTarget);
      setPatient(updated);
      toast.success('Document removed successfully');
    } catch {
      toast.error('Failed to remove document');
    } finally {
      setDeleteDocTarget(null);
    }
  };

  const getInitials = (name = '') =>
    name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  // ─── Render ───────────────────────────────────────────────────────────────

  if (loading) return <Loader message="Loading patient details..." />;
  if (!patient) return null;

  return (
    <div className="details-page">
      {/* Top bar — back + delete */}
      <div className="details-topbar">
        <button
          type="button"
          className="details-back-btn"
          onClick={() => navigate('/patients')}
          aria-label="Go back to patient list"
          id="back-to-list-btn"
        >
          <ArrowLeft size={18} />
          Back to Patient List
        </button>

        <div className="details-top-actions">
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => setDeletePatientModal(true)}
            id="delete-patient-btn"
            aria-label="Delete patient"
          >
            <Trash2 size={14} />
            Delete Patient
          </button>
        </div>
      </div>

      {/* Patient Info Card */}
      <div className="details-info-card">
        {/* Header with avatar + name */}
        <div className="details-info-header">
          <div className="details-avatar" aria-hidden="true">
            {getInitials(patient.fullName)}
          </div>
          <div>
            <div className="details-name">{patient.fullName}</div>
            <div className="details-id">Patient ID: {patient.patientId}</div>
          </div>
          <span
            className={`badge ${
              patient.status === PATIENT_STATUS.UPLOADED ? 'badge-success' : 'badge-draft'
            }`}
            style={{ marginLeft: 'auto' }}
          >
            {patient.status === PATIENT_STATUS.UPLOADED ? '✓ Uploaded' : '✎ Draft'}
          </span>
        </div>

        {/* Info Grid */}
        <div className="details-info-grid">
          <div className="details-field">
            <span className="details-field-label">Date of Birth</span>
            <span className="details-field-value">{formatDate(patient.dob)}</span>
          </div>
          <div className="details-field">
            <span className="details-field-label">Phone Number</span>
            <span className="details-field-value">+91 {patient.phone}</span>
          </div>
          <div className="details-field">
            <span className="details-field-label">Document Type</span>
            <span className="details-field-value">{patient.documentType || '—'}</span>
          </div>
          <div className="details-field">
            <span className="details-field-label">Record Status</span>
            <span className="details-field-value">
              {patient.status === PATIENT_STATUS.UPLOADED ? 'Uploaded' : 'Draft'}
            </span>
          </div>
          <div className="details-field">
            <span className="details-field-label">Date Added</span>
            <span className="details-field-value">{formatDate(patient.createdAt)}</span>
          </div>
          <div className="details-field">
            <span className="details-field-label">Last Updated</span>
            <span className="details-field-value">{formatDate(patient.updatedAt)}</span>
          </div>
        </div>

        {/* Notes */}
        {patient.notes && (
          <div className="details-notes-section">
            <div className="details-field-label">Additional Notes</div>
            <p className="details-notes-text">{patient.notes}</p>
          </div>
        )}
      </div>

      {/* Documents Section */}
      <div className="details-docs-card">
        <div className="details-docs-header">
          <h2 className="details-docs-title">
            Uploaded Documents ({patient.documents?.length || 0})
          </h2>
        </div>

        {!patient.documents || patient.documents.length === 0 ? (
          <div className="details-docs-empty" role="status">
            <FileText size={36} style={{ margin: '0 auto 12px', color: '#d1d5db' }} />
            <p>No documents uploaded for this patient.</p>
          </div>
        ) : (
          <div className="details-docs-list" role="list" aria-label="Patient documents">
            {patient.documents.map((doc) => (
              <FileCard
                key={doc.id}
                file={doc}
                showDownload={true}
                onDelete={(docId) => setDeleteDocTarget(docId)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete Patient Modal */}
      <Modal
        isOpen={deletePatientModal}
        title="Delete Patient Record"
        message={`Are you sure you want to permanently delete "${patient.fullName}"? All their documents will be removed. This action cannot be undone.`}
        confirmLabel="Yes, Delete Patient"
        confirmVariant="danger"
        onConfirm={handleDeletePatient}
        onClose={() => setDeletePatientModal(false)}
      />

      {/* Delete Document Modal */}
      <Modal
        isOpen={!!deleteDocTarget}
        title="Remove Document"
        message="Are you sure you want to remove this document? This action cannot be undone."
        confirmLabel="Remove Document"
        confirmVariant="danger"
        onConfirm={handleDeleteDocument}
        onClose={() => setDeleteDocTarget(null)}
      />
    </div>
  );
}
