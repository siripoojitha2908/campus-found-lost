import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';

function DashboardPage() {
  const [posts, setPosts] = useState([]);
  const [claims, setClaims] = useState([]);
  const [selectedTab, setSelectedTab] = useState('posts');

  const loadData = async () => {
    const [postsRes, claimsRes] = await Promise.all([api.get('/posts/mine'), api.get('/claims')]);
    setPosts(postsRes.data);
    setClaims(claimsRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    toast.success('Post deleted');
    loadData();
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Student dashboard</h1>
            <p className="text-slate-600">Manage your posts, claims, and account activity.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/browse" className="rounded-full border px-4 py-2 text-sm font-medium text-slate-700">Browse items</Link>
            <Link to="/profile" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">Profile</Link>
          </div>
        </div>

        <div className="mb-6 grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1fr_0.35fr]">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Create a new report</h2>
            <p className="mt-2 text-slate-600">Report a lost or found item to help the campus community.</p>
          </div>
          <div className="rounded-2xl bg-blue-50 p-4">
            <h3 className="font-semibold text-slate-900">Quick actions</h3>
            <Link to="/posts/new" className="mt-3 inline-flex rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Create post</Link>
          </div>
        </div>

        <div className="mb-6 flex gap-3">
          <button type="button" onClick={() => setSelectedTab('posts')} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedTab === 'posts' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700'}`}>My Posts</button>
          <button type="button" onClick={() => setSelectedTab('claims')} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedTab === 'claims' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700'}`}>My Claims</button>
        </div>

        {selectedTab === 'posts' ? (
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post._id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{post.title}</h3>
                    <p className="text-sm text-slate-600">{post.category} • {post.location}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{post.status}</span>
                    <button type="button" onClick={() => handleDelete(post._id)} className="rounded-full bg-red-600 px-3 py-1 text-sm font-medium text-white">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {claims.map((claim) => (
              <div key={claim._id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{claim.postId?.title || 'Item'}</h3>
                    <p className="text-sm text-slate-600">{claim.claimReason}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{claim.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
