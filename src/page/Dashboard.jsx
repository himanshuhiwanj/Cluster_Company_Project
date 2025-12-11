import React from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PowerIcon, BellIcon, MagnifyingGlassIcon, BookOpenIcon, StarIcon, AcademicCapIcon, UserIcon, EnvelopeIcon } from '@heroicons/react/24/outline';


// Mock data for demonstration - in a real app, this would come from an API
const userStats = {
  courses: 24,
  xp: 1240,
  badges: 8,
};

const recentActivities = [
  { text: 'Completed lesson: Intro to Algebra', time: '2 hours ago', type: 'xp', value: '+10 XP' },
  { text: 'Started course: React Basics', time: 'Yesterday', type: 'progress', value: 'In progress' },
  { text: 'Earned badge: Quick Learner', time: '3 days ago', type: 'badge', value: 'Badge' },
];

const enrolledCourses = [
  { name: 'React Basics', progress: 30, status: 'In Progress' },
  { name: 'Algebra I', progress: 100, status: 'Completed' },
  { name: 'Physics Essentials', progress: 8, status: 'In Progress' },
];


const StatCard = ({ icon, label, value }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-5 transition-transform transform hover:scale-105">
    <div className="bg-sky-100 text-sky-600 p-3 rounded-full">
      {icon}
    </div>
    <div>
      <div className="text-3xl font-bold text-slate-800">{value}</div>
      <div className="text-md text-slate-500">{label}</div>
    </div>
  </div>
);


const ActivityItem = ({ activity }) => (
    <li className="flex justify-between items-center py-4 border-b border-slate-200 last:border-b-0">
        <div>
            <p className="font-semibold text-slate-800">{activity.text}</p>
            <p className="text-sm text-slate-500">{activity.time}</p>
        </div>
        <div className={`text-sm font-medium px-3 py-1 rounded-full ${
            activity.type === 'xp' ? 'bg-emerald-100 text-emerald-700' :
            activity.type === 'progress' ? 'bg-amber-100 text-amber-700' :
            'bg-indigo-100 text-indigo-700'
        }`}>
            {activity.value}
        </div>
    </li>
);

const CourseItem = ({ course }) => (
    <li className="flex justify-between items-center py-3">
        <div>
            <p className="font-semibold text-slate-800">{course.name}</p>
            <div className="flex items-center gap-3 mt-1">
                <div className="w-full bg-slate-200 rounded-full h-2.5">
                    <div className="bg-sky-500 h-2.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
                </div>
                <span className="text-sm font-bold text-sky-600">{course.progress}%</span>
            </div>
        </div>
        <button className={`px-4 py-2 rounded-lg font-semibold text-sm transition-transform transform hover:scale-105 ${
            course.status === 'Completed' ? 'bg-slate-200 text-slate-700' : 'bg-sky-600 text-white'
        }`}>
            {course.status === 'Completed' ? 'View' : 'Resume'}
        </button>
    </li>
);


export default function Dashboard() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const navigate = useNavigate();

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-100">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-800">Welcome back, {user?.name || 'Learner'}!</h1>
            <p className="text-slate-500 mt-1">Let's continue your learning journey.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="text" placeholder="Search courses..." className="pl-10 pr-4 py-2.5 border border-slate-300 rounded-full w-64 focus:ring-2 focus:ring-sky-500 focus:outline-none transition" />
            </div>
            <button className="p-3 rounded-full bg-white shadow-md hover:bg-slate-200 transition">
              <BellIcon className="w-6 h-6 text-slate-600" />
            </button>
            <button onClick={logout} className="p-3 rounded-full bg-white shadow-md hover:bg-slate-200 transition">
              <PowerIcon className="w-6 h-6 text-red-500" />
            </button>
          </div>
        </header>

        {/* Main Content Grid */}
        <main className="grid grid-cols-12 gap-8">
          {/* Left Column */}
          <div className="col-span-12 lg:col-span-8 space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard icon={<AcademicCapIcon className="w-8 h-8"/>} label="Courses" value={userStats.courses} />
              <StatCard icon={<StarIcon className="w-8 h-8"/>} label="XP" value={`${userStats.xp / 1000}k`} />
              <StatCard icon={<BookOpenIcon className="w-8 h-8"/>} label="Badges" value={userStats.badges} />
            </div>

            {/* Recent Activity */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Recent Activity</h2>
              <ul className="space-y-2">
                {recentActivities.map((activity, index) => <ActivityItem key={index} activity={activity} />)}
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="col-span-12 lg:col-span-4 space-y-8">
            {/* User Info */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Your Info</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-100 p-3 rounded-full"><UserIcon className="w-6 h-6 text-slate-500" /></div>
                  <div>
                    <p className="text-sm text-slate-500">Name</p>
                    <p className="font-semibold text-slate-800">{user?.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-slate-100 p-3 rounded-full"><EnvelopeIcon className="w-6 h-6 text-slate-500" /></div>
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="font-semibold text-slate-800">{user?.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Courses Enrolled */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Courses Enrolled</h3>
              <ul className="divide-y divide-slate-200">
                {enrolledCourses.map((course, index) => <CourseItem key={index} course={course} />)}
              </ul>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
