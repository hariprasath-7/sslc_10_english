import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from './store/AuthContext';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { UnitsPage } from './pages/UnitsPage';
import { UnitDetailPage } from './pages/UnitDetailPage';
import { PracticeHubPage } from './pages/PracticeHubPage';
import { ExamPage } from './pages/ExamPage';
import { ExamRunnerPage } from './pages/ExamRunnerPage';
import { ExamResultPage } from './pages/ExamResultPage';
import { ProgressPage } from './pages/ProgressPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPage } from './pages/AdminPage';
import { VisualLabPage } from './pages/VisualLabPage';

function ProtectedRoute() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

function CatchAll() {
  const { user } = useAuth();
  return <Navigate to={user ? '/dashboard' : '/login'} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/units" element={<UnitsPage />} />
          <Route path="/units/:unitId" element={<UnitDetailPage />} />
          <Route path="/visual-lab" element={<VisualLabPage />} />
          <Route path="/practice/:hub" element={<PracticeHubPage />} />
          <Route path="/exam" element={<ExamPage />} />
          <Route path="/exam/result/:attemptId" element={<ExamResultPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>
        <Route path="/exam/run/:examId" element={<ExamRunnerPage />} />
      </Route>

      <Route path="*" element={<CatchAll />} />
    </Routes>
  );
}
