import { useEffect, useState } from 'react';
import api from '../api/axios';

function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);

  const loadData = async () => {
    const [statsRes, postsRes, usersRes] = await Promise.all([
      api.get('/admin/stats'),
      api.get('/admin/posts'),
      api.get('/admin/users')
    ]);
    setStats(statsRes.data);
    setPosts(postsRes.data);
    setUsers(usersRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold text-slate-900">Admin dashboard</h1>
        <p className="mt-2 text-slate-600">Review posts, claims, and campus users from one place.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-5">
          {stats && [
            ['Total Users', stats.totalUsers],
            ['Total Posts', stats.totalPosts],
            ['Lost Items', stats.lostItems],
            ['Found Items', stats.foundItems],
            ['Pending Claims', stats.pendingClaims]
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Recent reports</h2>
            <div className="mt-4 space-y-3">
              {posts.map((post) => (
                <div key={post._id} className="flex items-center justify-between border-b pb-2 text-sm">
                  <span>{post.title}</span>
                  <span className="text-slate-500">{post.type}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Users</h2>
            <div className="mt-4 space-y-3">
              {users.map((user) => (
                <div key={user._id} className="flex items-center justify-between border-b pb-2 text-sm">
                  <span>{user.name}</span>
                  <span className="text-slate-500">{user.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardPage;
