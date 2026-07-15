// usePatients hook — manages patient list state with CRUD operations

import { useState, useEffect, useCallback } from 'react';
import { getAll, remove } from '../services/patientService';

export function usePatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAll();
      // Sort newest first
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setPatients(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const deletePatient = useCallback(async (id) => {
    await remove(id);
    await fetchPatients();
  }, [fetchPatients]);

  return { patients, loading, error, refetch: fetchPatients, deletePatient };
}
