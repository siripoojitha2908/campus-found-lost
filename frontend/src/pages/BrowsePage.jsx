import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';

function BrowsePage() {
  const [posts, setPosts] = useState([]);
  const [filters, setFilters] = useState({ search: '', type: '', category: '', status: '', location: '', sort: 'desc' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) params.append(key, value);
        });
        const response = await api.get(`/posts?${params.toString()}`);
        setPosts(response.data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Unable to load items');
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, [filters]);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Browse items</h1>
            <p className="text-slate-600">Search through approved campus reports.</p>
          </div>
          <Link to="/" className="rounded-full border px-4 py-2 text-sm font-medium text-slate-700">Back home</Link>
        </div>
        <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-6">
          <input value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} placeholder="Search title" className="rounded-xl border px-3 py-2" />
          <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} className="rounded-xl border px-3 py-2">
            <option value="">All types</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
          <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} className="rounded-xl border px-3 py-2">
            <option value="">All categories</option>
            <option value="ID Card">ID Card</option>
            <option value="Wallet">Wallet</option>
            <option value="Keys">Keys</option>
            <option value="Mobile Phone">Mobile Phone</option>
            <option value="Earphones">Earphones</option>
            <option value="Laptop">Laptop</option>
            <option value="Books">Books</option>
            <option value="Water Bottle">Water Bottle</option>
            <option value="Charger">Charger</option>
            <option value="Other">Other</option>
          </select>
          <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })} className="rounded-xl border px-3 py-2">
            <option value="">All status</option>
            <option value="open">Open</option>
            <option value="claimed">Claimed</option>
            <option value="returned">Returned</option>
          </select>
          <input value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} placeholder="Location" className="rounded-xl border px-3 py-2" />
          <select value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })} className="rounded-xl border px-3 py-2">
            <option value="desc">Latest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </div>
        {loading ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-600 shadow-sm">Loading reports...</div>
        ) : posts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-600 shadow-sm">
            <p className="text-xl font-semibold text-slate-900">No reports available yet.</p>
            <p className="mt-2">Try refreshing or creating a new report from the dashboard.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <div key={post._id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <img src={`http://localhost:5000${post.image || '/uploads/placeholder.png'}`} alt={post.title} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-slate-900">{post.title}</h3>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase text-blue-700">{post.type}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{post.category} • {post.location}</p>
                  <p className="mt-2 text-sm text-slate-500">{new Date(post.date).toLocaleDateString()}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">{post.status}</span>
                    <Link to={`/items/${post._id}`} className="text-sm font-semibold text-blue-600">View details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BrowsePage;
