import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log('Forgot password:', data);
    navigate('/reset-password');
  };

  return (
    <AuthLayout>
      <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '8px' }}>Forgot Password</h2>
      <p style={{ fontSize: '13px', color: '#666', marginBottom: '32px' }}>
        Enter your registered email and get reset password link option
      </p>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Email Address"
          type="email"
          placeholder="vinu@gmail.com"
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
          })}
          error={errors.email?.message}
        />
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Button type="submit" style={{ width: '160px' }}>Continue</Button>
        </div>
      </form>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
