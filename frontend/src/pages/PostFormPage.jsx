import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';

const categories = ['ID Card', 'Wallet', 'Keys', 'Mobile Phone', 'Earphones', 'Laptop', 'Books', 'Water Bottle', 'Charger', 'Other'];

function PostFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [initialData, setInitialData] = useState(null);
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    if (!id) return;
    const loadPost = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/posts/${id}`);
        setInitialData(response.data);
        Object.entries({
          title: response.data.title,
          type: response.data.type,
          category: response.data.category,
          description: response.data.description,
          location: response.data.location,
          date: response.data.date.split('T')[0]
        }).forEach(([key, value]) => setValue(key, value));
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load post');
      } finally {
        setLoading(false);
      }
    };
    loadPost();
  }, [id, setValue]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const payload = {
        title: data.title,
        type: data.type,
        category: data.category,
        description: data.description,
        location: data.location,
        date: data.date
      };
      const url = id ? `/posts/${id}` : '/posts';
      const method = id ? api.put : api.post;
      await method(url, payload);
      toast.success(id ? 'Post updated' : 'Post created');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto w-full max-w-3xl rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-semibold text-slate-900">{id ? 'Edit report' : 'Create new report'}</h1>
        <p className="mt-2 text-slate-600">{id ? 'Update your item report.' : 'Report a lost or found item to reconnect belongings.'}</p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Title</label>
              <input {...register('title', { required: 'Title is required' })} className="w-full rounded-2xl border px-4 py-3" />
              {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Type</label>
              <select {...register('type', { required: 'Type is required' })} className="w-full rounded-2xl border px-4 py-3">
                <option value="">Select type</option>
                <option value="lost">Lost</option>
                <option value="found">Found</option>
              </select>
              {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Category</label>
              <select {...register('category', { required: 'Category is required' })} className="w-full rounded-2xl border px-4 py-3">
                <option value="">Select category</option>
                {categories.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
              {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>}
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Location</label>
              <input {...register('location', { required: 'Location is required' })} className="w-full rounded-2xl border px-4 py-3" />
              {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Date</label>
              <input type="date" {...register('date', { required: 'Date is required' })} className="w-full rounded-2xl border px-4 py-3" />
              {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>}
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Photo</label>
              <input type="file" {...register('image')} className="w-full rounded-2xl border px-4 py-3" />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
            <textarea {...register('description', { required: 'Description is required', minLength: { value: 15, message: 'Description must be at least 15 characters' } })} rows="6" className="w-full rounded-2xl border px-4 py-3" />
            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting || loading} className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300">
            {loading ? 'Saving...' : id ? 'Save changes' : 'Create report'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostFormPage;
