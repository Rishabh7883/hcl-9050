import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { attendanceApi, employeesApi, payrollApi } from '../api/services.js';
import { errMsg } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Notice, PageHeader } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import { useCountUp } from '../hooks/index.js';
import { attOut, empName, today } from '../utils.js';

function Stat({ value, text, icon }) {
  const shown = useCountUp(value);
  return (
    <div className="stat">
      <Icon name={icon} size={20} className="stat-icon" />
      <div className="stat-value">{shown}</div>
      <div className="muted">{text}</div>
    </div>
  );
}

function StatSkeleton({ count }) {
  return (
    <div className="stats" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => <div key={i} className="stat skeleton" />)}
    </div>
  );
}

function Shortcut({ to, icon, title, hint }) {
  return (
    <Link className="shortcut" to={to}>
      <Icon name={icon} size={22} />
      <span className="shortcut-text">
        <strong>{title}</strong>
        <span className="muted">{hint}</span>
      </span>
      <Icon name="arrow" size={16} className="shortcut-arrow" />
    </Link>
  );
}

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const t = today();
        if (isAdmin) {
          const [emps, att] = await Promise.all([employeesApi.getAll(), attendanceApi.list({ date: t })]);
          setStats({
            employees: emps.length,
            checkedIn: att.length,
            stillWorking: att.filter((a) => !attOut(a)).length,
          });
        } else {
          const [att, hist] = await Promise.all([
            attendanceApi.list({ employeeId: user.id, date: t }),
            payrollApi.history(user.id).catch(() => []),
          ]);
          setStats({
            status: att[0] ? (attOut(att[0]) ? 'Checked out' : 'Checked in') : 'Not checked in',
            payslips: hist.length,
          });
        }
      } catch (e) {
        setError(errMsg(e));
      }
    })();
  }, [isAdmin, user.id]);

  return (
    <>
      <PageHeader title={`${greeting()}, ${empName(user).split(' ')[0]}`} subtitle={new Date().toDateString()} />
      <Notice>{error}</Notice>

      {!stats && !error && <StatSkeleton count={isAdmin ? 3 : 2} />}
      {stats && isAdmin && (
        <div className="stats">
          <Stat value={stats.employees} text="Employees" icon="users" />
          <Stat value={stats.checkedIn} text="Checked in today" icon="attendance" />
          <Stat value={stats.stillWorking} text="Not yet checked out" icon="clock" />
        </div>
      )}
      {stats && !isAdmin && (
        <div className="stats">
          <Stat value={stats.status} text="Today's attendance" icon="clock" />
          <Stat value={stats.payslips} text="Payroll records" icon="receipt" />
        </div>
      )}

      <section className="panel">
        <h2>Shortcuts</h2>
        <div className="shortcuts">
          <Shortcut to="/attendance" icon="attendance" title="Check in or out" hint="Today's attendance" />
          {isAdmin && <Shortcut to="/employees" icon="users" title="Manage employees" hint="Add, edit or remove" />}
          {isAdmin && <Shortcut to="/payroll/calculate" icon="calculator" title="Run payroll" hint="Calculate a month" />}
          <Shortcut to="/payroll/history" icon="receipt" title="Payroll history" hint="Past salary records" />
        </div>
      </section>
    </>
  );
}
