import { lazy, Suspense } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from './store/AuthContext';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './pages/LoginPage';

const DashboardPage = lazy(() => import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const UnitsPage = lazy(() => import('./pages/UnitsPage').then((m) => ({ default: m.UnitsPage })));
const UnitDetailPage = lazy(() => import('./pages/UnitDetailPage').then((m) => ({ default: m.UnitDetailPage })));
const PracticeHubPage = lazy(() => import('./pages/PracticeHubPage').then((m) => ({ default: m.PracticeHubPage })));
const ExamPage = lazy(() => import('./pages/ExamPage').then((m) => ({ default: m.ExamPage })));
const ExamRunnerPage = lazy(() => import('./pages/ExamRunnerPage').then((m) => ({ default: m.ExamRunnerPage })));
const ExamResultPage = lazy(() => import('./pages/ExamResultPage').then((m) => ({ default: m.ExamResultPage })));
const ProgressPage = lazy(() => import('./pages/ProgressPage').then((m) => ({ default: m.ProgressPage })));
const BookmarksPage = lazy(() => import('./pages/BookmarksPage').then((m) => ({ default: m.BookmarksPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const VisualLabPage = lazy(() => import('./pages/VisualLabPage').then((m) => ({ default: m.VisualLabPage })));

function RouteFallback() {
  return (
    <div className="flex min-h-[45vh] items-center justify-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-4 py-2 text-xs font-medium text-muted shadow-card">
        <Loader2 size={14} className="animate-spin text-accent-strong" />
        Loading…
      </div>
    </div>
  );
}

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
    <Suspense fallback={<RouteFallback />}>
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
    </Suspense>
  );
}
