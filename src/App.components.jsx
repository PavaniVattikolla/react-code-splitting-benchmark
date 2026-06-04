import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation.jsx';

const Dashboard = lazy(() => import('./pages/DashboardWithModal.jsx'));
const Analytics = lazy(() => import('./pages/Analytics.jsx'));
const Editor = lazy(() => import('./pages/Editor.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));

export default function App() {
  return (
    <div className="app-shell">
      <Navigation />
      <div className="page-shell">
        <Suspense fallback={<div className="loading-shell">Loading page...</div>}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/editor" element={<Editor />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}
