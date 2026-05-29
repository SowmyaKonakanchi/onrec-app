import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Patients', path: '/patients' },
  { label: 'Doctors', path: '/doctors' },
  { label: 'Pharma Users', path: '/pharma-users' },
  { label: 'Broadcast Message', path: '/broadcast' },
  { label: 'Staff Management', path: '/staff' },
  { label: 'Settings', path: '/settings' },
  { label: 'Payment Setting', path: '/payment-setting' },
];

const MainLayout = () => (
  <div style={{ display: 'flex', minHeight: '100vh' }}>
    <aside
      style={{
        width: '220px',
        backgroundColor: '#1a2035',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 0',
        flexShrink: 0,
      }}
    >
      <div style={{ padding: '0 24px 24px', fontSize: '22px', fontWeight: '700', color: '#fff' }}>
        OneRec
      </div>
      <nav>
        {navItems.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            style={({ isActive }) => ({
              display: 'block',
              padding: '12px 24px',
              color: isActive ? '#fff' : '#a0aec0',
              textDecoration: 'none',
              backgroundColor: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
              fontSize: '14px',
            })}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>

    <main style={{ flex: 1, backgroundColor: '#f7f8fc', overflow: 'auto' }}>
      <Outlet />
    </main>
  </div>
);

export default MainLayout;
