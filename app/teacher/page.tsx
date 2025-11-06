'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import DashboardLayout from '@/components/DashboardLayout';
import { CheckCircle, XCircle, Clock, Calendar, Users } from 'lucide-react';

export default function TeacherDashboard() {
  const { currentUser, students, groups, attendances, markAttendance } = useStore();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedGroup, setSelectedGroup] = useState('');

  const teacherGroups = groups.filter(g =>
    g.kindergartenId === currentUser?.kindergartenId
  );

  const groupStudents = selectedGroup
    ? students.filter(s => s.groupId === selectedGroup)
    : students.filter(s => s.kindergartenId === currentUser?.kindergartenId);

  const todayAttendances = attendances.filter(a => {
    const aDate = new Date(a.date).toISOString().split('T')[0];
    return aDate === selectedDate;
  });

  const handleMarkAttendance = (studentId: string, status: 'present' | 'absent' | 'late') => {
    if (!currentUser) return;

    // Check if attendance already marked
    const existingAttendance = todayAttendances.find(a =>
      a.studentId === studentId &&
      new Date(a.date).toISOString().split('T')[0] === selectedDate
    );

    if (existingAttendance) {
      alert('Attendance already marked for this student today');
      return;
    }

    markAttendance({
      studentId,
      teacherId: currentUser.id,
      date: new Date(selectedDate),
      status,
    });
  };

  const getAttendanceStatus = (studentId: string) => {
    const attendance = todayAttendances.find(a => a.studentId === studentId);
    return attendance?.status;
  };

  const stats = {
    total: groupStudents.length,
    present: todayAttendances.filter(a => a.status === 'present').length,
    absent: todayAttendances.filter(a => a.status === 'absent').length,
    late: todayAttendances.filter(a => a.status === 'late').length,
  };

  return (
    <DashboardLayout title="Teacher Dashboard">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard icon={<Users />} label="Total Students" value={stats.total} color="blue" />
          <StatCard icon={<CheckCircle />} label="Present Today" value={stats.present} color="green" />
          <StatCard icon={<XCircle />} label="Absent Today" value={stats.absent} color="red" />
          <StatCard icon={<Clock />} label="Late Today" value={stats.late} color="yellow" />
        </div>

        {/* Attendance Management */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Mark Attendance</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Date</span>
                  </div>
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>Group</span>
                  </div>
                </label>
                <select
                  value={selectedGroup}
                  onChange={(e) => setSelectedGroup(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                >
                  <option value="">All Students</option>
                  {teacherGroups.map((group) => (
                    <option key={group.id} value={group.id}>
                      {group.name} ({group.ageRange})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {groupStudents.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No students found
              </div>
            ) : (
              groupStudents.map((student) => {
                const status = getAttendanceStatus(student.id);
                return (
                  <div key={student.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">{student.name}</h3>
                        <p className="text-sm text-gray-600">Age: {student.age} years</p>
                        {student.groupId && (
                          <p className="text-sm text-gray-600">
                            Group: {groups.find(g => g.id === student.groupId)?.name}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2 ml-4">
                        {status ? (
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium ${
                                status === 'present'
                                  ? 'bg-green-100 text-green-800'
                                  : status === 'absent'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {status === 'present' && <CheckCircle className="w-4 h-4 mr-2" />}
                              {status === 'absent' && <XCircle className="w-4 h-4 mr-2" />}
                              {status === 'late' && <Clock className="w-4 h-4 mr-2" />}
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </span>
                          </div>
                        ) : (
                          <>
                            <button
                              onClick={() => handleMarkAttendance(student.id, 'present')}
                              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition"
                            >
                              Present
                            </button>
                            <button
                              onClick={() => handleMarkAttendance(student.id, 'late')}
                              className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg text-sm font-medium transition"
                            >
                              Late
                            </button>
                            <button
                              onClick={() => handleMarkAttendance(student.id, 'absent')}
                              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition"
                            >
                              Absent
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Attendance Summary */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-green-700">Present</span>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-green-900 mt-2">{stats.present}</p>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-yellow-700">Late</span>
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <p className="text-2xl font-bold text-yellow-900 mt-2">{stats.late}</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-red-700">Absent</span>
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-2xl font-bold text-red-900 mt-2">{stats.absent}</p>
            </div>
          </div>
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700">
              <strong>Attendance Rate:</strong>{' '}
              {stats.total > 0
                ? Math.round(((stats.present + stats.late) / stats.total) * 100)
                : 0}
              %
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({ icon, label, value, color }: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  const colorClasses: { [key: string]: string } = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    red: 'bg-red-100 text-red-600',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className={`inline-flex p-3 rounded-lg ${colorClasses[color]} mb-4`}>
        {icon}
      </div>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
}
