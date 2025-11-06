'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import DashboardLayout from '@/components/DashboardLayout';
import { Building2, Users, CheckCircle, XCircle, Clock, Settings } from 'lucide-react';

export default function SuperAdminDashboard() {
  const { kindergartens, updateKindergartenStatus } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'kindergartens' | 'settings'>('overview');

  const stats = {
    total: kindergartens.length,
    approved: kindergartens.filter(k => k.status === 'approved').length,
    pending: kindergartens.filter(k => k.status === 'pending').length,
    rejected: kindergartens.filter(k => k.status === 'rejected').length,
  };

  return (
    <DashboardLayout title="Super Admin Dashboard">
      <div className="space-y-6">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow p-1 flex gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition ${
              activeTab === 'overview'
                ? 'bg-primary-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('kindergartens')}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition ${
              activeTab === 'kindergartens'
                ? 'bg-primary-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Kindergartens
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition ${
              activeTab === 'settings'
                ? 'bg-primary-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Settings
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              icon={<Building2 className="w-8 h-8" />}
              label="Total Kindergartens"
              value={stats.total}
              color="blue"
            />
            <StatCard
              icon={<CheckCircle className="w-8 h-8" />}
              label="Approved"
              value={stats.approved}
              color="green"
            />
            <StatCard
              icon={<Clock className="w-8 h-8" />}
              label="Pending"
              value={stats.pending}
              color="yellow"
            />
            <StatCard
              icon={<XCircle className="w-8 h-8" />}
              label="Rejected"
              value={stats.rejected}
              color="red"
            />
          </div>
        )}

        {/* Kindergartens Tab */}
        {activeTab === 'kindergartens' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Kindergarten Applications</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {kindergartens.map((kindergarten) => (
                <div key={kindergarten.id} className="p-6 hover:bg-gray-50 transition">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{kindergarten.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Director ID: {kindergarten.directorId}
                      </p>
                      <div className="mt-2">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            kindergarten.status === 'approved'
                              ? 'bg-green-100 text-green-800'
                              : kindergarten.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {kindergarten.status.charAt(0).toUpperCase() + kindergarten.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    {kindergarten.status === 'pending' && (
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => updateKindergartenStatus(kindergarten.id, 'approved')}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateKindergartenStatus(kindergarten.id, 'rejected')}
                          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-semibold text-gray-900">System Settings</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  System Logo URL
                </label>
                <input
                  type="text"
                  placeholder="https://example.com/logo.png"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Color
                </label>
                <input
                  type="color"
                  defaultValue="#0ea5e9"
                  className="h-12 w-full rounded-lg cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Language
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none">
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
              <button className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition">
                Save Settings
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function StatCard({ icon, label, value, color }: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: 'blue' | 'green' | 'yellow' | 'red';
}) {
  const colors = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    red: 'bg-red-100 text-red-600',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className={`inline-flex p-3 rounded-lg ${colors[color]} mb-4`}>
        {icon}
      </div>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
}
