const Button = ({ children, fullWidth = false, type = 'button', ...props }) => (
  <button
    type={type}
    {...props}
    style={{
      width: fullWidth ? '100%' : 'auto',
      padding: '10px 32px',
      backgroundColor: '#2563eb',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      fontSize: '14px',
      cursor: 'pointer',
      fontWeight: '500',
      ...props.style,
    }}
  >
    {children}
  </button>
);

export default Button;
