// useFileUpload hook — manages file drag & drop, validation, preview, and removal

import { useState, useCallback } from 'react';
import { validateFile } from '../utils/validators';
import toast from 'react-hot-toast';

function generateDocId() {
  return 'doc_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9);
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function useFileUpload() {
  const [files, setFiles] = useState([]); // array of { id, name, size, type, base64, uploadedAt }
  const [isDragging, setIsDragging] = useState(false);

  const addFiles = useCallback(async (newFiles) => {
    const fileArray = Array.from(newFiles);
    const toProcess = [];

    for (const file of fileArray) {
      const error = validateFile(file);
      if (error) {
        toast.error(error);
        continue;
      }
      toProcess.push(file);
    }

    const processed = await Promise.all(
      toProcess.map(async (file) => {
        const base64 = await fileToBase64(file);
        return {
          id: generateDocId(),
          name: file.name,
          size: file.size,
          type: file.type,
          base64,
          uploadedAt: new Date().toISOString(),
        };
      })
    );

    if (processed.length > 0) {
      setFiles((prev) => [...prev, ...processed]);
      toast.success(`${processed.length} file(s) added successfully`);
    }
  }, []);

  const removeFile = useCallback((id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const clearFiles = useCallback(() => {
    setFiles([]);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      addFiles(e.dataTransfer.files);
    },
    [addFiles]
  );

  return {
    files,
    isDragging,
    addFiles,
    removeFile,
    clearFiles,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
}
