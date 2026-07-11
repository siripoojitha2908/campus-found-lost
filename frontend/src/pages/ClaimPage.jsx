import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';

function ClaimPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      claimReason: 'I believe this is mine. Provide when/where you lost it and any unique details (approximate date/time, location, distinguishing marks).',
      identifyingDetails: 'Color, brand, model/serial (if any), distinguishing marks, or other proof of ownership.'
    }
  });

  const onSubmit = async (data) => {
    try {
      await api.post('/claims', { postId: id, ...data });
      toast.success('Claim submitted');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit claim');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Submit claim request</h2>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <textarea {...register('claimReason', { required: 'Claim reason is required', minLength: { value: 10, message: 'Minimum 10 characters' } })} placeholder="Why do you believe this item is yours?" className="min-h-28 w-full rounded-xl border px-4 py-3" />
          {errors.claimReason && <p className="text-sm text-red-600">{errors.claimReason.message}</p>}
          <textarea {...register('identifyingDetails', { required: 'Identifying details are required', minLength: { value: 10, message: 'Minimum 10 characters' } })} placeholder="Describe distinctive details you can provide" className="min-h-28 w-full rounded-xl border px-4 py-3" />
          {errors.identifyingDetails && <p className="text-sm text-red-600">{errors.identifyingDetails.message}</p>}
          <button type="submit" className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white">Submit claim</button>
        </form>
      </div>
    </div>
  );
}

export default ClaimPage;
