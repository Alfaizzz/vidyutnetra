import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TheftDetection from './pages/TheftDetection';
import CaseDetail from './pages/CaseDetail';
import Topology from './pages/Topology';
import ConsumptionAnalysis from './pages/ConsumptionAnalysis';
import PhysicalTampering from './pages/PhysicalTampering';
import ZeroDayProtection from './pages/ZeroDayProtection';
import AIApplications from './pages/AIApplications';
import PredictiveMaintenance from './pages/PredictiveMaintenance';
import LoadForecasting from './pages/LoadForecasting';
import CommandCenter from './pages/CommandCenter';
import GISView from './pages/GISView';
import Reports from './pages/Reports';
import Admin from './pages/Admin';
import FieldTeamDashboard from './pages/FieldTeamDashboard';
import FieldApp from './pages/FieldApp';
import DigitalTwin from './pages/DigitalTwin';
import SystemHealth from './pages/SystemHealth';
import HelpCenter from './pages/HelpCenter';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/theft-detection" element={<ProtectedRoute><TheftDetection /></ProtectedRoute>} />
            <Route path="/theft-detection/:caseId" element={<ProtectedRoute><CaseDetail /></ProtectedRoute>} />
            <Route path="/topology" element={<ProtectedRoute><Topology /></ProtectedRoute>} />
            <Route path="/consumption" element={<ProtectedRoute><ConsumptionAnalysis /></ProtectedRoute>} />
            <Route path="/physical-tampering" element={<ProtectedRoute><PhysicalTampering /></ProtectedRoute>} />
            <Route path="/zero-day" element={<ProtectedRoute><ZeroDayProtection /></ProtectedRoute>} />
            <Route path="/ai-applications" element={<ProtectedRoute><AIApplications /></ProtectedRoute>} />
            <Route path="/predictive-maintenance" element={<ProtectedRoute><PredictiveMaintenance /></ProtectedRoute>} />
            <Route path="/load-forecasting" element={<ProtectedRoute><LoadForecasting /></ProtectedRoute>} />
            <Route path="/command-center" element={<ProtectedRoute><CommandCenter /></ProtectedRoute>} />
            <Route path="/gis" element={<ProtectedRoute><GISView /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
            <Route path="/field-team" element={<ProtectedRoute><FieldTeamDashboard /></ProtectedRoute>} />
            <Route path="/field-app" element={<ProtectedRoute><FieldApp /></ProtectedRoute>} />
            <Route path="/digital-twin" element={<ProtectedRoute><DigitalTwin /></ProtectedRoute>} />
            <Route path="/system-health" element={<ProtectedRoute><SystemHealth /></ProtectedRoute>} />
            <Route path="/help" element={<ProtectedRoute><HelpCenter /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
