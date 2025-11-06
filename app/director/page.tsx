'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import DashboardLayout from '@/components/DashboardLayout';
import { Building, Users, GraduationCap, DollarSign, MapPin, Plus, Send } from 'lucide-react';

export default function DirectorDashboard() {
  const { currentUser, branches, students, teachers, groups, addBranch, addStudent, addTeacher, addGroup, addPayment } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'branches' | 'teachers' | 'students' | 'groups' | 'payments'>('overview');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');

  // Form states
  const [branchForm, setBranchForm] = useState({ name: '', address: '' });
  const [teacherForm, setTeacherForm] = useState({ phone: '', name: '', branchId: '' });
  const [studentForm, setStudentForm] = useState({
    name: '',
    age: '',
    parentPhone: '',
    paymentAmount: '',
    branchId: '',
    groupId: '',
  });
  const [groupForm, setGroupForm] = useState({ name: '', ageRange: '', branchId: '', teacherId: '' });
  const [paymentForm, setPaymentForm] = useState({ studentId: '', amount: '', method: 'cash' });
  const [notificationForm, setNotificationForm] = useState({ recipient: '', message: '' });

  const kindergartenBranches = branches.filter(b => b.kindergartenId === currentUser?.kindergartenId);
  const kindergartenStudents = students.filter(s => s.kindergartenId === currentUser?.kindergartenId);
  const kindergartenTeachers = teachers.filter(t => t.kindergartenId === currentUser?.kindergartenId);
  const kindergartenGroups = groups.filter(g => g.kindergartenId === currentUser?.kindergartenId);

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser?.kindergartenId) return;
    addBranch({
      kindergartenId: currentUser.kindergartenId,
      name: branchForm.name,
      address: branchForm.address,
    });
    setBranchForm({ name: '', address: '' });
    setShowModal(false);
  };

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser?.kindergartenId) return;
    addTeacher({
      userId: Date.now().toString(),
      kindergartenId: currentUser.kindergartenId,
      branchId: teacherForm.branchId || undefined,
    });
    setTeacherForm({ phone: '', name: '', branchId: '' });
    setShowModal(false);
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser?.kindergartenId) return;
    addStudent({
      name: studentForm.name,
      age: parseInt(studentForm.age),
      kindergartenId: currentUser.kindergartenId,
      branchId: studentForm.branchId || undefined,
      groupId: studentForm.groupId || undefined,
      parentPhone: studentForm.parentPhone,
      paymentAmount: parseFloat(studentForm.paymentAmount),
      balance: 0,
    });
    setStudentForm({ name: '', age: '', parentPhone: '', paymentAmount: '', branchId: '', groupId: '' });
    setShowModal(false);
  };

  const handleAddGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser?.kindergartenId) return;
    addGroup({
      name: groupForm.name,
      ageRange: groupForm.ageRange,
      kindergartenId: currentUser.kindergartenId,
      branchId: groupForm.branchId || undefined,
      teacherId: groupForm.teacherId || undefined,
    });
    setGroupForm({ name: '', ageRange: '', branchId: '', teacherId: '' });
    setShowModal(false);
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    addPayment({
      studentId: paymentForm.studentId,
      amount: parseFloat(paymentForm.amount),
      date: new Date(),
      method: paymentForm.method,
    });
    setPaymentForm({ studentId: '', amount: '', method: 'cash' });
    setShowModal(false);
  };

  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Notification sent to ${notificationForm.recipient}: ${notificationForm.message}`);
    setNotificationForm({ recipient: '', message: '' });
    setShowModal(false);
  };

  const openModal = (type: string) => {
    setModalType(type);
    setShowModal(true);
  };

  return (
    <DashboardLayout title="Director Dashboard">
      <div className="space-y-6">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow p-1 flex gap-2 overflow-x-auto">
          {['overview', 'branches', 'teachers', 'students', 'groups', 'payments'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`py-3 px-4 rounded-md font-medium transition whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={<MapPin />} label="Branches" value={kindergartenBranches.length} color="blue" />
            <StatCard icon={<Users />} label="Teachers" value={kindergartenTeachers.length} color="green" />
            <StatCard icon={<GraduationCap />} label="Students" value={kindergartenStudents.length} color="purple" />
            <StatCard icon={<Building />} label="Groups" value={kindergartenGroups.length} color="orange" />
          </div>
        )}

        {/* Branches Tab */}
        {activeTab === 'branches' && (
          <div className="bg-white rounded-lg shadow-md">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold">Branches</h2>
              <button
                onClick={() => openModal('branch')}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
              >
                <Plus className="w-4 h-4" />
                Add Branch
              </button>
            </div>
            <div className="divide-y divide-gray-200">
              {kindergartenBranches.map((branch) => (
                <div key={branch.id} className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">{branch.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{branch.address}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Teachers Tab */}
        {activeTab === 'teachers' && (
          <div className="bg-white rounded-lg shadow-md">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold">Teachers</h2>
              <button
                onClick={() => openModal('teacher')}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
              >
                <Plus className="w-4 h-4" />
                Add Teacher
              </button>
            </div>
            <div className="divide-y divide-gray-200">
              {kindergartenTeachers.map((teacher) => (
                <div key={teacher.id} className="p-6">
                  <p className="text-sm text-gray-600">Teacher ID: {teacher.userId}</p>
                  <p className="text-sm text-gray-600">Branch ID: {teacher.branchId || 'Not assigned'}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Students Tab */}
        {activeTab === 'students' && (
          <div className="bg-white rounded-lg shadow-md">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold">Students</h2>
              <button
                onClick={() => openModal('student')}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
              >
                <Plus className="w-4 h-4" />
                Add Student
              </button>
            </div>
            <div className="divide-y divide-gray-200">
              {kindergartenStudents.map((student) => (
                <div key={student.id} className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">{student.name}</h3>
                  <p className="text-sm text-gray-600">Age: {student.age} years</p>
                  <p className="text-sm text-gray-600">Parent: {student.parentPhone}</p>
                  <p className="text-sm text-gray-600">Balance: ${student.balance}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Groups Tab */}
        {activeTab === 'groups' && (
          <div className="bg-white rounded-lg shadow-md">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold">Groups</h2>
              <button
                onClick={() => openModal('group')}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
              >
                <Plus className="w-4 h-4" />
                Add Group
              </button>
            </div>
            <div className="divide-y divide-gray-200">
              {kindergartenGroups.map((group) => (
                <div key={group.id} className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                  <p className="text-sm text-gray-600">Age Range: {group.ageRange}</p>
                  <p className="text-sm text-gray-600">
                    Students: {kindergartenStudents.filter(s => s.groupId === group.id).length}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Add Payment</h2>
                <button
                  onClick={() => openModal('notification')}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
                >
                  <Send className="w-4 h-4" />
                  Send Notification
                </button>
              </div>
              <form onSubmit={handleAddPayment} className="space-y-4">
                <select
                  value={paymentForm.studentId}
                  onChange={(e) => setPaymentForm({ ...paymentForm, studentId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                >
                  <option value="">Select Student</option>
                  {kindergartenStudents.map((student) => (
                    <option key={student.id} value={student.id}>{student.name}</option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Amount"
                  value={paymentForm.amount}
                  onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <select
                  value={paymentForm.method}
                  onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="transfer">Bank Transfer</option>
                </select>
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                >
                  Add Payment
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold mb-4">
              Add {modalType.charAt(0).toUpperCase() + modalType.slice(1)}
            </h3>

            {modalType === 'branch' && (
              <form onSubmit={handleAddBranch} className="space-y-4">
                <input
                  type="text"
                  placeholder="Branch Name"
                  value={branchForm.name}
                  onChange={(e) => setBranchForm({ ...branchForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Address"
                  value={branchForm.address}
                  onChange={(e) => setBranchForm({ ...branchForm, address: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {modalType === 'teacher' && (
              <form onSubmit={handleAddTeacher} className="space-y-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={teacherForm.phone}
                  onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Name"
                  value={teacherForm.name}
                  onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <select
                  value={teacherForm.branchId}
                  onChange={(e) => setTeacherForm({ ...teacherForm, branchId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Select Branch (Optional)</option>
                  {kindergartenBranches.map((branch) => (
                    <option key={branch.id} value={branch.id}>{branch.name}</option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {modalType === 'student' && (
              <form onSubmit={handleAddStudent} className="space-y-4">
                <input
                  type="text"
                  placeholder="Student Name"
                  value={studentForm.name}
                  onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <input
                  type="number"
                  placeholder="Age"
                  value={studentForm.age}
                  onChange={(e) => setStudentForm({ ...studentForm, age: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <input
                  type="tel"
                  placeholder="Parent Phone"
                  value={studentForm.parentPhone}
                  onChange={(e) => setStudentForm({ ...studentForm, parentPhone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <input
                  type="number"
                  placeholder="Monthly Payment Amount"
                  value={studentForm.paymentAmount}
                  onChange={(e) => setStudentForm({ ...studentForm, paymentAmount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <select
                  value={studentForm.branchId}
                  onChange={(e) => setStudentForm({ ...studentForm, branchId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Select Branch (Optional)</option>
                  {kindergartenBranches.map((branch) => (
                    <option key={branch.id} value={branch.id}>{branch.name}</option>
                  ))}
                </select>
                <select
                  value={studentForm.groupId}
                  onChange={(e) => setStudentForm({ ...studentForm, groupId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Select Group (Optional)</option>
                  {kindergartenGroups.map((group) => (
                    <option key={group.id} value={group.id}>{group.name}</option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {modalType === 'group' && (
              <form onSubmit={handleAddGroup} className="space-y-4">
                <input
                  type="text"
                  placeholder="Group Name"
                  value={groupForm.name}
                  onChange={(e) => setGroupForm({ ...groupForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Age Range (e.g., 3-4 years)"
                  value={groupForm.ageRange}
                  onChange={(e) => setGroupForm({ ...groupForm, ageRange: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
                <select
                  value={groupForm.branchId}
                  onChange={(e) => setGroupForm({ ...groupForm, branchId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Select Branch (Optional)</option>
                  {kindergartenBranches.map((branch) => (
                    <option key={branch.id} value={branch.id}>{branch.name}</option>
                  ))}
                </select>
                <select
                  value={groupForm.teacherId}
                  onChange={(e) => setGroupForm({ ...groupForm, teacherId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Select Teacher (Optional)</option>
                  {kindergartenTeachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>Teacher {teacher.userId}</option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {modalType === 'notification' && (
              <form onSubmit={handleSendNotification} className="space-y-4">
                <select
                  value={notificationForm.recipient}
                  onChange={(e) => setNotificationForm({ ...notificationForm, recipient: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                >
                  <option value="">Select Recipient</option>
                  <option value="all-teachers">All Teachers</option>
                  <option value="all-parents">All Parents</option>
                  {kindergartenTeachers.map((teacher) => (
                    <option key={teacher.id} value={`teacher-${teacher.id}`}>
                      Teacher {teacher.userId}
                    </option>
                  ))}
                </select>
                <textarea
                  placeholder="Message"
                  value={notificationForm.message}
                  onChange={(e) => setNotificationForm({ ...notificationForm, message: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg h-32"
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
                  >
                    Send
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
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
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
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
