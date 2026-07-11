import { Link } from 'react-router-dom';

const stats = [
  { label: 'Items reported', value: '1.2K+' },
  { label: 'Claims resolved', value: '95%' },
  { label: 'Campus users', value: '700+' }
];

const features = [
  { title: 'Instant reporting', text: 'Submit lost or found items with a few clicks and attach photos instantly.' },
  { title: 'Smart matching', text: 'Search by category, location, and date to recognize the right item quickly.' },
  { title: 'Secure claims', text: 'Track requests, verify ownership, and coordinate handoffs with confidence.' }
];

function HomePage({ user }) {
  return (
    <div className="min-h-screen bg-transparent">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div className="text-xl font-semibold tracking-tight text-slate-900">Campus Lost & Found</div>
        <nav className="flex flex-wrap items-center gap-3">
          <Link to="/browse" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-600">Browse Items</Link>
          {!user ? (
            <>
              <Link to="/login" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700">Login</Link>
              <Link to="/register" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700">Register</Link>
            </>
          ) : (
            <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700">Dashboard</Link>
          )}
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">Secure campus reunions</span>
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">Recover what matters on campus with one simple portal.</h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">Students can report lost items, post found belongings, and submit claim requests in minutes with a polished, trusted experience.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/register" className="rounded-full bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Create Account</Link>
              <Link to="/browse" className="rounded-full border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-600">Browse Reports</Link>
            </div>
            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur">
                  <p className="text-2xl font-semibold text-slate-900">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Live campus activity</p>
                <h2 className="mt-2 text-2xl font-semibold">Why students use it</h2>
              </div>
              <div className="rounded-full bg-blue-500/20 px-3 py-1 text-sm font-medium text-blue-200">Fast & secure</div>
            </div>
            <div className="mt-8 space-y-4">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                  <h3 className="font-semibold text-white">{feature.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-6 lg:px-8 lg:py-10">
          <div className="rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-sm backdrop-blur">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">How it works</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900">From report to reunion in three simple steps</h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {['Create an account', 'Report a lost or found item', 'Track claims and reconnect belongings'].map((step, index) => (
                <div key={step} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-left shadow-sm">
                  <p className="text-sm font-semibold text-blue-600">0{index + 1}</p>
                  <p className="mt-3 font-medium text-slate-800">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/80 px-6 py-8 text-center text-sm text-slate-600 backdrop-blur">
        Campus Lost & Found Portal • Built for modern campus communities
      </footer>
    </div>
  );
}

export default HomePage;
