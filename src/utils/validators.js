// Form and file validation utilities

import { PHONE_REGEX, ACCEPTED_FILE_TYPES, MAX_FILE_SIZE_BYTES, ACCEPTED_EXTENSIONS } from './constants';

/**
 * Validate the patient form fields
 * @param {object} values - form field values
 * @returns {object} errors keyed by field name
 */
export function validatePatientForm(values) {
  const errors = {};

  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required (min 2 characters)';
  }

  if (!values.patientId || values.patientId.trim() === '') {
    errors.patientId = 'Patient ID / UHID is required';
  }

  if (!values.dob) {
    errors.dob = 'Date of birth is required';
  } else {
    const dobDate = new Date(values.dob);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (dobDate >= today) {
      errors.dob = 'Date of birth must be in the past';
    }
  }

  if (!values.phone || values.phone.trim() === '') {
    errors.phone = 'Phone number is required';
  } else if (!PHONE_REGEX.test(values.phone.replace(/\s/g, ''))) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number';
  }

  if (!values.documentType) {
    errors.documentType = 'Please select a document type';
  }

  return errors;
}

/**
 * Validate a single file
 * @param {File} file
 * @returns {string|null} error message or null
 */
export function validateFile(file) {
  const ext = '.' + file.name.split('.').pop().toLowerCase();
  const typeOk = ACCEPTED_FILE_TYPES.includes(file.type) || ACCEPTED_EXTENSIONS.includes(ext);
  if (!typeOk) {
    return `"${file.name}" is not a supported format (PDF, JPG, PNG only)`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `"${file.name}" exceeds the 10 MB size limit`;
  }
  return null;
}

/**
 * Check if form has any errors
 */
export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
