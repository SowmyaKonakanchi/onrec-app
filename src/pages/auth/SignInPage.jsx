import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const SignInPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log('Sign in:', data);
    navigate('/dashboard');
  };

  return (
    <AuthLayout>
      <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '32px' }}>Sign In</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="User Name"
          placeholder="sowmya.sowmii"
          {...register('username', { required: 'Username is required' })}
          error={errors.username?.message}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••••"
          {...register('password', { required: 'Password is required' })}
          error={errors.password?.message}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
            <input type="checkbox" {...register('rememberMe')} />
            Remember me
          </label>
          <Link to="/forgot-password" style={{ fontSize: '13px', color: '#2563eb', textDecoration: 'none' }}>
            Forgot password?
          </Link>
        </div>

        <div style={{ textAlign: 'center' }}>
          <Button type="submit" style={{ width: '160px' }}>Sign In</Button>
        </div>
      </form>
    </AuthLayout>
  );
};

export default SignInPage;
