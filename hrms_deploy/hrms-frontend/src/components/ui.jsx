import { useCallback, useEffect, useRef, useState } from 'react';
import { label } from '../utils.js';
import Icon, { LogoMark } from './Icon.jsx';

export function PageHeader({ title, subtitle, children }) {
  return (
    <header className="page-head">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      <div className="actions">{children}</div>
    </header>
  );
}

export function Notice({ type = 'error', children }) {
  if (!children) return null;
  return (
    <div className={`notice ${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon name={type === 'error' ? 'alert' : 'check'} size={18} />
      <span>{children}</span>
    </div>
  );
}

export function Modal({ title, onClose, children }) {
  const [closing, setClosing] = useState(false);
  const timer = useRef();

  // Plays the exit animation first, then tells the parent to unmount the modal.
  const close = useCallback(() => {
    setClosing(true);
    timer.current = setTimeout(onClose, 160);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(timer.current);
    };
  }, [close]);

  return (
    <div className={`overlay${closing ? ' closing' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="icon-btn" onClick={close} aria-label="Close"><Icon name="close" size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Empty({ children }) {
  return (
    <div className="empty">
      <Icon name="inbox" size={30} />
      <span>{children}</span>
    </div>
  );
}

// columns: [{ key, label, render?(row), className? }]. Without columns, every simple field of the first row is shown.
export function DataTable({ columns, rows, empty = 'Nothing here yet.' }) {
  if (!rows || rows.length === 0) return <Empty>{empty}</Empty>;
  const cols =
    columns ??
    Object.keys(rows[0])
      .filter((k) => k !== 'password' && typeof rows[0][k] !== 'object')
      .map((k) => ({ key: k, label: label(k) }));
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{cols.map((c) => <th key={c.key}>{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id ?? i}>
              {cols.map((c) => <td key={c.key} className={c.className}>{c.render ? c.render(r) : String(r[c.key] ?? '—')}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function KeyValue({ data }) {
  const entries = Object.entries(data || {}).filter(([k, v]) => k !== 'password' && typeof v !== 'object');
  return (
    <dl className="kv">
      {entries.map(([k, v]) => (
        <div key={k} className={k === 'netSalary' ? 'kv-hero' : undefined}>
          <dt>{label(k)}</dt>
          <dd>{String(v ?? '—')}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Field({ label: text, children }) {
  return (
    <label className="field">
      <span>{text}</span>
      {children}
    </label>
  );
}

// Shared frame for Login, Signup and the 404 page.
export function AuthShell({ children, wide = false }) {
  return (
    <div className="auth">
      <aside className="auth-aside" aria-hidden="true">
        <div className="orbit"><i /><i /><i /></div>
        <div className="auth-brand"><LogoMark size={34} /><span>HRMS</span></div>
        <div className="auth-pitch">
          <h2>Attendance, people and payroll in one place.</h2>
          <ul>
            <li><Icon name="attendance" size={18} /> Check in and out in one click</li>
            <li><Icon name="users" size={18} /> Keep the employee directory current</li>
            <li><Icon name="calculator" size={18} /> Run each month's payroll from attendance</li>
          </ul>
        </div>
      </aside>
      <main className="auth-main">
        <div className={`auth-card${wide ? ' wide' : ''}`}>{children}</div>
      </main>
    </div>
  );
}
