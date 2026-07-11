import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';

function isValidGitamEmail(email) {
  return /^[a-zA-Z0-9._%+-]+@(student\.gitam\.edu|gitam\.edu)$/.test(email);
}

function RegisterPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    if (!isValidGitamEmail(data.email)) {
      toast.error('Please use a valid GITAM email address (@student.gitam.edu or @gitam.edu)');
      return;
    }

    try {
      const response = await api.post('/auth/register', data);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      window.dispatchEvent(new Event('storage'));
      toast.success('Registration successful');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Create your account</h2>
        <p className="mt-2 text-sm text-slate-600">Join the campus lost & found portal.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <input {...register('name', { required: 'Name is required' })} placeholder="Full Name" className="w-full rounded-xl border px-4 py-3" />
          {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
          <input {...register('studentId', { required: 'Student ID is required' })} placeholder="Student ID" className="w-full rounded-xl border px-4 py-3" />
          {errors.studentId && <p className="text-sm text-red-600">{errors.studentId.message}</p>}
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
          <input type="password" {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Password must be at least 8 characters' } })} placeholder="Password" className="w-full rounded-xl border px-4 py-3" />
          {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
          <input type="password" {...register('confirmPassword', { required: 'Please confirm password' })} placeholder="Confirm Password" className="w-full rounded-xl border px-4 py-3" />
          {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>}
          <button className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:bg-blue-300" disabled={isSubmitting || Object.keys(errors).length > 0}>Register</button>
        </form>
        <p className="mt-4 text-sm text-slate-600">Already have an account? <Link to="/login" className="font-medium text-blue-600">Login</Link></p>
      </div>
    </div>
  );
}

export default RegisterPage;
