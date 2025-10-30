import { useMemo } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Drivers from './pages/Drivers';
import FareProfile from './pages/FareProfile';
import Promotions from './pages/Promotions';

function App() {
  const navItems = useMemo(
    () => [
      { path: '/', label: 'Dashboard', exact: true },
      { path: '/drivers', label: 'Drivers' },
      { path: '/fare-profile', label: 'Fare Profile' },
      { path: '/promotions', label: 'Ticket Promotions' }
    ],
    []
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      <nav
        style={{
          width: '240px',
          background: '#111827',
          color: '#fff',
          padding: '24px 16px',
          boxSizing: 'border-box'
        }}
      >
        <h1 style={{ margin: '0 0 24px', fontSize: '1.5rem' }}>Saffar Admin</h1>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '12px' }}>
          {navItems.map((item) => (
            <li key={item.path}>
              <Link style={{ color: '#f9fafb', textDecoration: 'none' }} to={item.path}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <main style={{ flex: 1, padding: '32px', background: '#f3f4f6' }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/fare-profile" element={<FareProfile />} />
          <Route path="/promotions" element={<Promotions />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
