import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function SchoolDashboard() {
  const { userData } = useAuth();

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="glass-card p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-heading font-bold text-white">
                School Dashboard 🏫
              </h1>
              <p className="text-gray-400 mt-1">{userData?.name || 'Your School'}</p>
            </div>
            <Link to="/messages" className="btn-primary text-sm">📩 Contact Admin</Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Students', value: '120', icon: '👥' },
            { label: 'Teachers', value: '8', icon: '👨‍🏫' },
            { label: 'Active Courses', value: '5', icon: '📚' },
            { label: 'Lab Status', value: 'Active', icon: '🔬' },
          ].map((s, i) => (
            <div key={i} className="glass-card p-5 text-center">
              <div className="text-2xl mb-2">{s.icon}</div>
              <p className="text-2xl font-heading font-bold text-white">{s.value}</p>
              <p className="text-gray-500 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Lab Request Status */}
          <div className="glass-card p-8">
            <h2 className="text-lg font-heading font-bold text-white mb-6">Robotics Lab Status</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 rounded-xl bg-success/10">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-success animate-pulse" />
                  <span className="text-white text-sm">Lab Equipment Delivered</span>
                </div>
                <span className="text-xs text-gray-500">Jan 2026</span>
              </div>
              <div className="flex justify-between items-center p-4 rounded-xl bg-success/10">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-success animate-pulse" />
                  <span className="text-white text-sm">Teacher Training Completed</span>
                </div>
                <span className="text-xs text-gray-500">Feb 2026</span>
              </div>
              <div className="flex justify-between items-center p-4 rounded-xl bg-warning/10">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-warning animate-pulse" />
                  <span className="text-white text-sm">Advanced Kit Installation</span>
                </div>
                <span className="text-xs text-gray-500">In Progress</span>
              </div>
            </div>
          </div>

          {/* School Info */}
          <div className="glass-card p-8">
            <h2 className="text-lg font-heading font-bold text-white mb-6">School Information</h2>
            <div className="space-y-4">
              {[
                { label: 'School Name', value: userData?.name || 'School Name' },
                { label: 'Contact Email', value: userData?.email || 'school@email.com' },
                { label: 'Partnership Since', value: 'January 2026' },
                { label: 'Plan', value: 'Premium' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-primary/10">
                  <span className="text-sm text-gray-400">{item.label}</span>
                  <span className="text-sm text-white font-medium">{item.value}</span>
                </div>
              ))}
            </div>
            <button className="btn-outline w-full mt-6 text-sm">Edit Information</button>
          </div>
        </div>
      </div>
    </div>
  );
}
