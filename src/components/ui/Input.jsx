import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, ...props }, ref) => (
  <div style={{ marginBottom: '16px' }}>
    {label && (
      <label style={{ display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px' }}>
        {label}
      </label>
    )}
    <div style={{ borderLeft: '3px solid #2563eb', paddingLeft: '8px' }}>
      <input
        ref={ref}
        {...props}
        style={{
          width: '100%',
          border: 'none',
          borderBottom: '1px solid #ddd',
          outline: 'none',
          fontSize: '14px',
          padding: '6px 0',
          background: 'transparent',
          boxSizing: 'border-box',
        }}
      />
    </div>
    {error && <span style={{ color: 'red', fontSize: '12px' }}>{error}</span>}
  </div>
));

Input.displayName = 'Input';
export default Input;
