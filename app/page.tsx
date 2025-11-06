'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { Building2, Phone, UserCircle } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const login = useStore((state) => state.login);
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('super_admin');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = await login(phone, role);
    if (user) {
      // Route based on role
      if (user.role === 'super_admin') {
        router.push('/super-admin');
      } else if (user.role === 'director') {
        router.push('/director');
      } else if (user.role === 'teacher') {
        router.push('/teacher');
      }
    } else {
      setError('Invalid phone number or role');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-4">
              <Building2 className="w-10 h-10 text-primary-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Kindergarten Management
            </h1>
            <p className="text-gray-600">Sign in to your account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>Phone Number</span>
                </div>
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1234567890"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <UserCircle className="w-4 h-4" />
                  <span>Role</span>
                </div>
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
              >
                <option value="super_admin">Super Admin</option>
                <option value="director">Director</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-lg hover:shadow-xl"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 text-center">Demo Accounts:</p>
            <div className="mt-3 space-y-2 text-xs text-gray-500">
              <div className="bg-gray-50 p-2 rounded">
                <strong>Super Admin:</strong> +1111111111
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <strong>Director:</strong> +2222222222
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <strong>Teacher:</strong> +4444444444
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
