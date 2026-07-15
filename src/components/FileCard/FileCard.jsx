// FileCard — displays an uploaded file with name, size, date, and actions

import { CheckCircle2, Trash2, Download, FileText, Image } from 'lucide-react';
import { formatFileSize, formatUploadedAt, getFileTypeLabel } from '../../utils/formatters';
import './FileCard.css';

/**
 * File card component used in the Upload page and Patient Details page
 * @param {object} file - { id, name, size, type, base64, uploadedAt }
 * @param {function} onDelete - called with file.id
 * @param {boolean} showDownload - show download button (patient details page)
 */
export default function FileCard({ file, onDelete, showDownload = false }) {
  const typeLabel = getFileTypeLabel(file.type);
  const isPdf = file.type === 'application/pdf';
  const iconClass = isPdf ? 'pdf' : 'img';

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = file.base64;
    link.download = file.name;
    link.click();
  };

  return (
    <div className="file-card" role="listitem">
      {/* File type icon */}
      <div className={`file-card-icon ${iconClass}`} aria-hidden="true">
        {isPdf ? (
          <FileText size={20} />
        ) : (
          <Image size={20} />
        )}
        <span className="file-card-icon-label">{typeLabel}</span>
      </div>

      {/* File info */}
      <div className="file-card-info">
        <div className="file-card-name" title={file.name}>{file.name}</div>
        <div className="file-card-meta">
          {formatFileSize(file.size)}. {formatUploadedAt(file.uploadedAt)}
        </div>
      </div>

      {/* Actions */}
      <div className="file-card-actions">
        <span className="file-card-check" aria-label="File uploaded successfully">
          <CheckCircle2 size={18} />
        </span>

        {showDownload && (
          <button
            type="button"
            className="file-card-download-btn"
            onClick={handleDownload}
            aria-label={`Download ${file.name}`}
            title="Download"
          >
            <Download size={16} />
          </button>
        )}

        {onDelete && (
          <button
            type="button"
            className="file-card-delete-btn"
            onClick={() => onDelete(file.id)}
            aria-label={`Remove ${file.name}`}
            title="Remove file"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
