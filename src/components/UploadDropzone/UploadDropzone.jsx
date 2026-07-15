// UploadDropzone — drag & drop file upload zone matching Figma design

import { useRef } from 'react';
import { CloudUpload, FolderOpen } from 'lucide-react';
import './UploadDropzone.css';

/**
 * Drag & Drop file upload zone
 * @param {boolean} isDragging - active drag state
 * @param {function} onDragOver
 * @param {function} onDragLeave
 * @param {function} onDrop
 * @param {function} onFilesSelected - called with FileList when browsing
 */
export default function UploadDropzone({
  isDragging,
  onDragOver,
  onDragLeave,
  onDrop,
  onFilesSelected,
}) {
  const inputRef = useRef(null);

  const handleBrowseClick = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e) => {
    if (e.target.files?.length) {
      onFilesSelected(e.target.files);
      // Reset so same file can be re-selected
      e.target.value = '';
    }
  };

  return (
    <div className="dropzone-wrapper">
      <div
        className={`dropzone ${isDragging ? 'dragging' : ''}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        role="region"
        aria-label="File upload drop zone"
        onClick={handleBrowseClick}
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleBrowseClick()}
      >
        {/* Cloud Upload Icon */}
        <div className="dropzone-icon" aria-hidden="true">
          <CloudUpload size={72} strokeWidth={1.5} />
        </div>

        <p className="dropzone-title">
          {isDragging ? 'Drop your files here!' : 'Drag & drop your files here'}
        </p>
        <p className="dropzone-or">or</p>

        {/* Browse Files Button */}
        <button
          type="button"
          className="dropzone-browse-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleBrowseClick();
          }}
          aria-label="Browse files to upload"
        >
          <FolderOpen size={16} />
          Browse Files
        </button>

        {/* Hidden file input */}
        <input
          ref={inputRef}
          type="file"
          className="dropzone-input"
          multiple
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleInputChange}
          aria-hidden="true"
          tabIndex={-1}
          id="file-upload-input"
        />
      </div>

      <p className="dropzone-hint">
        Supported formats: PDF, JPG, PNG (Max size: 10MB per file)
      </p>
    </div>
  );
}
