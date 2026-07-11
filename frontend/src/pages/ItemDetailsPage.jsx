import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';

function ItemDetailsPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const loadPost = async () => {
      const response = await api.get(`/posts/${id}`);
      setPost(response.data);
    };
    loadPost();
  }, [id]);

  if (!post) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <Link to="/browse" className="text-sm font-semibold text-blue-600">← Back to browse</Link>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <img src={`http://localhost:5000${post.image || '/uploads/placeholder.png'}`} alt={post.title} className="h-80 w-full rounded-2xl object-cover" />
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-semibold text-slate-900">{post.title}</h1>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold uppercase text-blue-700">{post.type}</span>
            </div>
            <div className="mt-4 space-y-2 text-slate-600">
              <p><span className="font-semibold text-slate-800">Category:</span> {post.category}</p>
              <p><span className="font-semibold text-slate-800">Location:</span> {post.location}</p>
              <p><span className="font-semibold text-slate-800">Date:</span> {new Date(post.date).toLocaleDateString()}</p>
              <p><span className="font-semibold text-slate-800">Posted by:</span> {post.postedBy?.name}</p>
            </div>
            <p className="mt-6 text-slate-700">{post.description}</p>
            {post.type === 'found' && (
              <Link to={`/claims/${post._id}`} className="mt-6 inline-flex rounded-full bg-blue-600 px-5 py-3 font-semibold text-white">Submit claim request</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetailsPage;
