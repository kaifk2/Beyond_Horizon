// Utility functions for formatting dates, file sizes, etc.

/**
 * Format a date string to readable format: "20 May 2026"
 * @param {string|Date} date
 */
export function formatDate(date) {
  if (!date) return '-';
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

/**
 * Format file size from bytes to human-readable string
 * @param {number} bytes
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = bytes / 1024;
  return `${kb.toFixed(1)} KB`;
}

/**
 * Get file extension icon type label
 * @param {string} mimeType
 */
export function getFileTypeLabel(mimeType) {
  if (mimeType === 'application/pdf') return 'PDF';
  if (mimeType === 'image/jpeg' || mimeType === 'image/jpg') return 'JPG';
  if (mimeType === 'image/png') return 'PNG';
  return 'FILE';
}

/**
 * Get file icon color based on type
 * @param {string} mimeType
 */
export function getFileIconColor(mimeType) {
  if (mimeType === 'application/pdf') return '#E53E3E';
  return '#3182CE';
}

/**
 * Get today's date in yyyy-mm-dd format for max date on DOB input
 */
export function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Format ISO timestamp for display
 * @param {string} isoString
 */
export function formatUploadedAt(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  return `uploaded on ${d.getDate()} ${d.toLocaleString('default', { month: 'short' })} ${d.getFullYear()}`;
}
