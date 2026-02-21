import { Link, Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function AppLayout() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/leads">Leads</Link>
        <Link to="/call-logs">Call Logs</Link>
        <Link to="/follow-ups">Follow Ups</Link>
        <span>{user?.fullName} ({user?.role})</span>
        <button className="secondary" onClick={logout}>Logout</button>
      </nav>
      <main className="page">
        <Outlet />
      </main>
    </>
  );
}
