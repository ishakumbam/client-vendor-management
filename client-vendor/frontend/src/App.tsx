import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import OnboardingDetail from './pages/OnboardingDetail';
import OnboardingList from './pages/OnboardingList';
import DocumentUpload from './pages/DocumentUpload';
import Analytics from './pages/Analytics';
import AdminPanel from './pages/AdminPanel';
import AuditLogs from './pages/AuditLogs';
import Layout from './components/Layout';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="onboardings" element={<OnboardingList />} />
            <Route path="onboardings/:id" element={<OnboardingDetail />} />
            <Route path="documents/upload" element={<DocumentUpload />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="admin" element={<AdminPanel />} />
            <Route path="audit" element={<AuditLogs />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

