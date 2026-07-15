// UploadPatient page — main document upload page matching Figma design
// Implements: drag & drop, patient form, file preview, validation, CRUD

import { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { User, FileText, Lock, Shield, Calendar } from 'lucide-react';

import UploadDropzone from '../../components/UploadDropzone/UploadDropzone';
import FileCard from '../../components/FileCard/FileCard';
import { useFileUpload } from '../../hooks/useFileUpload';
import { validatePatientForm } from '../../utils/validators';
import { DOCUMENT_TYPES, MAX_NOTES_LENGTH, PATIENT_STATUS } from '../../utils/constants';
import { getTodayString } from '../../utils/formatters';
import { create, saveDraft } from '../../services/patientService';

import './UploadPatient.css';

const INITIAL_FORM = {
  fullName: '',
  patientId: '',
  dob: '',
  phone: '',
  documentType: '',
  notes: '',
};

/**
 * Upload Patient page — core page for uploading documents with patient info
 */
export default function UploadPatient() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    files,
    isDragging,
    addFiles,
    removeFile,
    clearFiles,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  } = useFileUpload();

  // ─── Handlers ───────────────────────────────────────────────────────────────

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear individual field error on change
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }, []);

  const handlePhoneChange = useCallback((e) => {
    // Allow only digits, max 10
    const val = e.target.value.replace(/\D/g, '').slice(0, 10);
    setForm((prev) => ({ ...prev, phone: val }));
    setErrors((prev) => ({ ...prev, phone: undefined }));
  }, []);

  const handleNotesChange = useCallback((e) => {
    const val = e.target.value.slice(0, MAX_NOTES_LENGTH);
    setForm((prev) => ({ ...prev, notes: val }));
  }, []);

  // ─── Submit / Draft ──────────────────────────────────────────────────────────

  const handleUpload = async () => {
    const formErrors = validatePatientForm(form);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      toast.error('Please fix the errors before uploading');
      return;
    }
    if (files.length === 0) {
      toast.error('Please upload at least one document');
      return;
    }
    if (!consent) {
      toast.error('Please confirm the consent checkbox');
      return;
    }

    setSubmitting(true);
    try {
      await create({ ...form, documents: files, status: PATIENT_STATUS.UPLOADED });
      toast.success('Patient documents uploaded successfully!');
      setForm(INITIAL_FORM);
      clearFiles();
      setConsent(false);
      setErrors({});
      navigate('/patients');
    } catch (err) {
      toast.error('Upload failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveDraft = async () => {
    setSubmitting(true);
    try {
      await saveDraft({ ...form, documents: files });
      toast.success('Draft saved successfully!');
      setForm(INITIAL_FORM);
      clearFiles();
      setConsent(false);
    } catch (err) {
      toast.error('Failed to save draft.');
    } finally {
      setSubmitting(false);
    }
  };

  // ─── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="upload-page">
      {/* Page Header */}
      <div className="upload-header">
        <div className="upload-header-left">
          <h1>Upload the patient documents</h1>
          <p>Upload and manage your medical documents securely</p>
        </div>
        <div className="upload-secure-badge" aria-label="Security indicator">
          <Lock size={14} />
          100% Secure &amp; Encrypted
        </div>
      </div>

      <div className="upload-grid">
        {/* ── LEFT COLUMN ─────────────────────────────────────────────────────── */}
        <div>
          {/* Dropzone */}
          <UploadDropzone
            isDragging={isDragging}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onFilesSelected={addFiles}
          />

          {/* ── Patient Information ──────────────────────────────────────────── */}
          <div className="section-header">
            <span className="section-header-icon" aria-hidden="true">
              <User size={18} />
            </span>
            Patient Information
          </div>

          <div className="patient-form-grid">
            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="fullName" className="form-label required">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className={`form-input ${errors.fullName ? 'error' : ''}`}
                placeholder="Enter patient full name"
                value={form.fullName}
                onChange={handleChange}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                aria-invalid={!!errors.fullName}
              />
              {errors.fullName && (
                <span id="fullName-error" className="form-error" role="alert">{errors.fullName}</span>
              )}
            </div>

            {/* Patient ID / UHID */}
            <div className="form-group">
              <label htmlFor="patientId" className="form-label required">Patient ID / UHID</label>
              <input
                id="patientId"
                name="patientId"
                type="text"
                className={`form-input ${errors.patientId ? 'error' : ''}`}
                placeholder="Enter Patient ID"
                value={form.patientId}
                onChange={handleChange}
                aria-describedby={errors.patientId ? 'patientId-error' : undefined}
                aria-invalid={!!errors.patientId}
              />
              {errors.patientId && (
                <span id="patientId-error" className="form-error" role="alert">{errors.patientId}</span>
              )}
            </div>

            {/* Date of Birth */}
            <div className="form-group">
              <label htmlFor="dob" className="form-label required">Date of Birth</label>
              <div className="dob-field">
                <input
                  id="dob"
                  name="dob"
                  type="date"
                  className={`form-input ${errors.dob ? 'error' : ''}`}
                  placeholder="Select date of birth"
                  value={form.dob}
                  onChange={handleChange}
                  max={getTodayString()}
                  aria-describedby={errors.dob ? 'dob-error' : undefined}
                  aria-invalid={!!errors.dob}
                />
                <Calendar size={16} className="dob-icon" aria-hidden="true" />
              </div>
              {errors.dob && (
                <span id="dob-error" className="form-error" role="alert">{errors.dob}</span>
              )}
            </div>

            {/* Phone Number */}
            <div className="form-group">
              <label htmlFor="phone" className="form-label required">Phone Number</label>
              <div className={`phone-field ${errors.phone ? 'error' : ''}`}>
                <div className="phone-prefix">
                  <span className="phone-flag">🇮🇳</span>
                  <span>+91</span>
                </div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="phone-input"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={handlePhoneChange}
                  maxLength={10}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  aria-invalid={!!errors.phone}
                />
              </div>
              {errors.phone && (
                <span id="phone-error" className="form-error" role="alert">{errors.phone}</span>
              )}
            </div>
          </div>

          {/* ── Document Details ─────────────────────────────────────────────── */}
          <div className="section-header" style={{ marginTop: '8px' }}>
            <span className="section-header-icon" aria-hidden="true">
              <FileText size={18} />
            </span>
            Document Details
          </div>

          {/* Document Type */}
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label htmlFor="documentType" className="form-label required">Document Type</label>
            <select
              id="documentType"
              name="documentType"
              className={`form-select ${errors.documentType ? 'error' : ''}`}
              value={form.documentType}
              onChange={handleChange}
              aria-describedby={errors.documentType ? 'documentType-error' : undefined}
              aria-invalid={!!errors.documentType}
            >
              <option value="">Select document type</option>
              {DOCUMENT_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.documentType && (
              <span id="documentType-error" className="form-error" role="alert">{errors.documentType}</span>
            )}
          </div>

          {/* Additional Notes */}
          <div className="form-group">
            <label htmlFor="notes" className="form-label">Additional Notes (Optional)</label>
            <textarea
              id="notes"
              name="notes"
              className="form-textarea"
              placeholder="Write any additional information about this document..."
              value={form.notes}
              onChange={handleNotesChange}
              rows={4}
              maxLength={MAX_NOTES_LENGTH}
              aria-label="Additional notes"
            />
            <div className="notes-footer" aria-live="polite">
              {form.notes.length}/{MAX_NOTES_LENGTH}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN — Documents Panel ────────────────────────────────── */}
        <div>
          <div className="docs-panel">
            <div className="docs-panel-header">
              <h3 className="docs-panel-title">
                Uploaded Documents({files.length})
              </h3>
              {files.length > 0 && (
                <Link to="/patients" className="docs-panel-viewall">
                  View all
                </Link>
              )}
            </div>

            {/* File List */}
            {files.length === 0 ? (
              <div className="docs-panel-empty" aria-label="No documents uploaded yet">
                No documents uploaded yet
              </div>
            ) : (
              <ul className="docs-panel-list" role="list" aria-label="Uploaded documents">
                {files.map((file) => (
                  <FileCard
                    key={file.id}
                    file={file}
                    onDelete={removeFile}
                  />
                ))}
              </ul>
            )}

            {/* Secure & Confidential */}
            <div className="secure-badge">
              <Shield size={20} color="#25952d" fill="rgba(37,149,45,0.15)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div className="secure-badge-text">
                <h4>Secure &amp; Confidential</h4>
                <p>All documents are encrypted and stored securely</p>
              </div>
            </div>

            {/* Consent Checkbox */}
            <div className="consent-row">
              <input
                type="checkbox"
                id="consent"
                className="consent-checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                aria-required="true"
              />
              <label htmlFor="consent" className="consent-label">
                I confirm that the uploaded documents belong to the patient mentioned above.{' '}
                <span className="required-mark" aria-hidden="true">*</span>
              </label>
            </div>

            {/* Footer Action Buttons */}
            <div className="upload-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleSaveDraft}
                disabled={submitting}
                id="save-draft-btn"
                aria-label="Save as draft"
              >
                💾 Save as Draft
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleUpload}
                disabled={submitting}
                id="upload-documents-btn"
                aria-label="Upload documents"
              >
                ☁ Upload Documents
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
