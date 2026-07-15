// Application-wide constants

export const DOCUMENT_TYPES = [
  'Lab Report',
  'X-Ray / Radiology',
  'Prescription',
  'Discharge Summary',
  'Blood Test Report',
  'MRI / CT Scan',
  'ECG / Echo Report',
  'Vaccination Record',
  'Insurance Document',
  'Other',
];

export const ACCEPTED_FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
export const ACCEPTED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];
export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const MAX_NOTES_LENGTH = 300;

export const PHONE_PREFIX = '+91';
export const PHONE_REGEX = /^[6-9]\d{9}$/;

export const STORAGE_KEY = 'patient_docs_data';

export const PATIENT_STATUS = {
  DRAFT: 'draft',
  UPLOADED: 'uploaded',
};
