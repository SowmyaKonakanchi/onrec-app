import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  const onSubmit = () => navigate('/');

  return (
    <AuthLayout>
      <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '32px' }}>Reset Password</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="New Password"
          type="password"
          placeholder="••••••••••"
          {...register('password', { required: 'Required', minLength: { value: 6, message: 'Min 6 chars' } })}
          error={errors.password?.message}
        />
        <Input
          label="Confirm New Password"
          type="password"
          placeholder="••••••••••"
          {...register('confirmPassword', {
            required: 'Required',
            validate: (val) => val === watch('password') || 'Passwords do not match',
          })}
          error={errors.confirmPassword?.message}
        />
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Button type="submit" style={{ width: '160px' }}>Submit</Button>
        </div>
      </form>
    </AuthLayout>
  );
};

export default ResetPasswordPage;
