// patientService.js
// CRUD abstraction over Local Storage.
// All methods return Promises so they can be swapped for fetch() calls
// when migrating to Spring Boot + PostgreSQL with zero UI changes.

import { STORAGE_KEY, PATIENT_STATUS } from '../utils/constants';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateId() {
  return 'pat_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9);
}

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Get all patients
 * @returns {Promise<Patient[]>}
 */
export function getAll() {
  return Promise.resolve(readStore());
}

/**
 * Get a single patient by ID
 * @param {string} id
 * @returns {Promise<Patient>}
 */
export function getById(id) {
  const patients = readStore();
  const patient = patients.find((p) => p.id === id);
  if (!patient) return Promise.reject(new Error('Patient not found'));
  return Promise.resolve(patient);
}

/**
 * Create a new patient record
 * @param {object} data - patient form data + documents array
 * @returns {Promise<Patient>}
 */
export function create(data) {
  const patients = readStore();
  const now = new Date().toISOString();
  const newPatient = {
    id: generateId(),
    fullName: data.fullName,
    patientId: data.patientId,
    dob: data.dob,
    phone: data.phone,
    documentType: data.documentType,
    notes: data.notes || '',
    status: PATIENT_STATUS.UPLOADED,
    documents: data.documents || [],
    createdAt: now,
    updatedAt: now,
  };
  patients.push(newPatient);
  writeStore(patients);
  return Promise.resolve(newPatient);
}

/**
 * Save a draft (same as create but with draft status)
 * @param {object} data
 * @returns {Promise<Patient>}
 */
export function saveDraft(data) {
  const patients = readStore();
  const now = new Date().toISOString();
  const newPatient = {
    id: generateId(),
    fullName: data.fullName || '',
    patientId: data.patientId || '',
    dob: data.dob || '',
    phone: data.phone || '',
    documentType: data.documentType || '',
    notes: data.notes || '',
    status: PATIENT_STATUS.DRAFT,
    documents: data.documents || [],
    createdAt: now,
    updatedAt: now,
  };
  patients.push(newPatient);
  writeStore(patients);
  return Promise.resolve(newPatient);
}

/**
 * Update an existing patient record
 * @param {string} id
 * @param {object} data
 * @returns {Promise<Patient>}
 */
export function update(id, data) {
  const patients = readStore();
  const index = patients.findIndex((p) => p.id === id);
  if (index === -1) return Promise.reject(new Error('Patient not found'));
  const updated = {
    ...patients[index],
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  };
  patients[index] = updated;
  writeStore(patients);
  return Promise.resolve(updated);
}

/**
 * Delete a patient record
 * @param {string} id
 * @returns {Promise<void>}
 */
export function remove(id) {
  const patients = readStore();
  const filtered = patients.filter((p) => p.id !== id);
  writeStore(filtered);
  return Promise.resolve();
}

/**
 * Delete a specific document from a patient
 * @param {string} patientId
 * @param {string} documentId
 * @returns {Promise<Patient>}
 */
export function removeDocument(patientId, documentId) {
  const patients = readStore();
  const index = patients.findIndex((p) => p.id === patientId);
  if (index === -1) return Promise.reject(new Error('Patient not found'));
  patients[index].documents = patients[index].documents.filter((d) => d.id !== documentId);
  patients[index].updatedAt = new Date().toISOString();
  writeStore(patients);
  return Promise.resolve(patients[index]);
}

const patientService = { getAll, getById, create, saveDraft, update, remove, removeDocument };
export default patientService;
