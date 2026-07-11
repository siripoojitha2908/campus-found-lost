import { useEffect, useState } from 'react';
import api from '../api/axios';

function ProfilePage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      const response = await api.get('/auth/profile');
      setProfile(response.data);
    };
    loadProfile();
  }, []);

  if (!profile) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Your profile</h2>
        <div className="mt-6 space-y-3 text-slate-700">
          <p><span className="font-semibold">Name:</span> {profile.name}</p>
          <p><span className="font-semibold">Student ID:</span> {profile.studentId}</p>
          <p><span className="font-semibold">Email:</span> {profile.email}</p>
          <p><span className="font-semibold">Role:</span> {profile.role}</p>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
