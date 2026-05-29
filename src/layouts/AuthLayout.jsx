const AuthLayout = ({ children }) => (
  <div style={{ display: 'flex', minHeight: '100vh' }}>
    {/* Left blue panel */}
    <div
      style={{
        flex: 1,
        backgroundColor: '#2563eb',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px',
        color: '#fff',
      }}
    >
      <p style={{ fontSize: '20px', fontWeight: '400', marginBottom: '8px' }}>Welcome to</p>
      <h1 style={{ fontSize: '40px', fontWeight: '700', margin: '0 0 16px' }}>OneRec</h1>
      <p style={{ fontSize: '16px', opacity: 0.9 }}>Super Admin Portal</p>
    </div>

    {/* Right form panel */}
    <div
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px',
        backgroundColor: '#fff',
      }}
    >
      <div style={{ width: '100%', maxWidth: '360px' }}>{children}</div>
    </div>
  </div>
);

export default AuthLayout;
