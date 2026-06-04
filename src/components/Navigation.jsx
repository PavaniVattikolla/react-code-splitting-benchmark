import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navigation() {
  return (
    <header className="navigation" data-testid="main-navigation">
      <div className="brand">Code Split Benchmark</div>
      <nav>
        <NavLink data-testid="nav-dashboard" to="/" className={linkClass} end>
          Dashboard
        </NavLink>
        <NavLink data-testid="nav-analytics" to="/analytics" className={linkClass}>
          Analytics
        </NavLink>
        <NavLink data-testid="nav-editor" to="/editor" className={linkClass}>
          Editor
        </NavLink>
        <NavLink data-testid="nav-settings" to="/settings" className={linkClass}>
          Settings
        </NavLink>
      </nav>
    </header>
  );
}
