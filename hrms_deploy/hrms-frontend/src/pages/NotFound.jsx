import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { AuthShell } from '../components/ui.jsx';

export default function NotFound() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <AuthShell>
      <div className="auth-form">
        <div className="big-404">404</div>
        <div>
          <h1>Page not found</h1>
          <p className="muted">The address does not match any page in HRMS.</p>
        </div>
        <Link className="btn lg" to="/dashboard">Go to dashboard</Link>
      </div>
    </AuthShell>
  );
}
