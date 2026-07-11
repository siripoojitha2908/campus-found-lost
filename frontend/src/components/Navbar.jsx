import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Navbar() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const navigate = useNavigate();

  useEffect(() => {
    const syncUser = () => setUser(JSON.parse(localStorage.getItem('user') || 'null'));
    window.addEventListener('storage', syncUser);
    return () => window.removeEventListener('storage', syncUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('storage'));
    navigate('/login');
  };

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-4 lg:px-8">
        <Link to="/" className="text-lg font-semibold text-slate-900">Campus Lost & Found</Link>
        <nav className="flex flex-wrap items-center gap-2">
          <Link to="/browse" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600">Browse</Link>
          {!user ? (
            <>
              <Link to="/login" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">Login</Link>
              <Link to="/register" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">Register</Link>
            </>
          ) : (
            <>
              <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">Dashboard</Link>
              <Link to="/profile" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600">Profile</Link>
              <button type="button" onClick={handleLogout} className="rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700">Logout</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
