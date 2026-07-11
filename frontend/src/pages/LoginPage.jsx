import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';

function isValidGitamEmail(email) {
  return /^[a-zA-Z0-9._%+-]+@(student\.gitam\.edu|gitam\.edu)$/.test(email);
}

function LoginPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    if (!isValidGitamEmail(data.email)) {
      toast.error('Please use a valid GITAM email address (@student.gitam.edu or @gitam.edu)');
      return;
    }

    try {
      const response = await api.post('/auth/login', data);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      window.dispatchEvent(new Event('storage'));
      toast.success('Login successful');
      navigate(response.data.user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Welcome back</h2>
        <p className="mt-2 text-sm text-slate-600">Use your campus credentials to continue.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <input
              {...register('email', {
                required: 'Email is required',
                validate: (value) => isValidGitamEmail(value) || 'Please use a valid GITAM email address (@student.gitam.edu or @gitam.edu)'
              })}
              placeholder="Email"
              className="w-full rounded-xl border px-4 py-3"
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>
          <input type="password" {...register('password', { required: 'Password is required' })} placeholder="Password" className="w-full rounded-xl border px-4 py-3" />
          {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
          <button className="w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-400" disabled={isSubmitting || Object.keys(errors).length > 0}>Login</button>
        </form>
        <p className="mt-4 text-sm text-slate-600">Need an account? <Link to="/register" className="font-medium text-blue-600">Register</Link></p>
      </div>
    </div>
  );
}

export default LoginPage;
