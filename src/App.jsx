// App.jsx — root component with routing configuration

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import AppLayout from './layouts/AppLayout';
import HomePage from './pages/HomePage/HomePage';
import UploadPatient from './pages/UploadPatient/UploadPatient';
import PatientList from './pages/PatientList/PatientList';
import PatientDetails from './pages/PatientDetails/PatientDetails';

/**
 * Root App component — sets up React Router and global Toast notifications
 *
 * Routes:
 *   /           → Home / Dashboard
 *   /upload     → Upload Patient Documents
 *   /patients   → Patient List (View all)
 *   /patients/:id → Patient Details (View + Delete individual)
 *   /appointments → placeholder (future)
 *   * → redirect to /
 */
export default function App() {
  return (
    <BrowserRouter>
      {/* Global toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '0.875rem',
            borderRadius: '10px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
          },
          success: {
            iconTheme: { primary: '#25952d', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#dc2626', secondary: '#fff' },
          },
        }}
      />

      <Routes>
        <Route element={<AppLayout />}>
          {/* Dashboard */}
          <Route path="/" element={<HomePage />} />

          {/* Upload */}
          <Route path="/upload" element={<UploadPatient />} />

          {/* Patient records */}
          <Route path="/patients" element={<PatientList />} />
          <Route path="/patients/:id" element={<PatientDetails />} />

          {/* Appointments — placeholder */}
          <Route
            path="/appointments"
            element={
              <div style={{ padding: '40px', textAlign: 'center', color: '#6b7280', fontFamily: 'Poppins, sans-serif' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111', marginBottom: 8 }}>Appointments</h2>
                <p>This feature is coming soon.</p>
              </div>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
