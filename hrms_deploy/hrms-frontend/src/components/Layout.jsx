import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { empName } from '../utils.js';
import Icon, { LogoMark } from './Icon.jsx';

const LINKS = [
  { to: '/dashboard', text: 'Dashboard', icon: 'dashboard' },
  { to: '/employees', text: 'Employees', icon: 'users', admin: true },
  { to: '/attendance', text: 'Attendance', icon: 'attendance' },
  { to: '/payroll/structure', text: 'Salary structure', icon: 'layers', admin: true },
  { to: '/payroll/calculate', text: 'Run payroll', icon: 'calculator', admin: true },
  { to: '/payroll/history', text: 'Payroll history', icon: 'receipt' },
  { to: '/profile', text: 'My profile', icon: 'user' },
];

const initials = (name) =>
  String(name).split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('') || '?';

export default function Layout() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand"><LogoMark size={30} /><span>HRMS</span></div>
        <nav>
          {LINKS.filter((l) => !l.admin || isAdmin).map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon name={l.icon} />
              <span>{l.text}</span>
            </NavLink>
          ))}
        </nav>
        <div className="me">
          <div className="avatar" aria-hidden="true">{initials(empName(user))}</div>
          <div className="me-text">
            <div className="me-name">{empName(user)}</div>
            <div className="me-sub">{user.email}</div>
          </div>
          <button className="icon-btn on-dark" onClick={handleLogout} aria-label="Log out" title="Log out">
            <Icon name="logout" />
          </button>
        </div>
      </aside>
      <main className="content">
        <div className="page" key={location.pathname}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
