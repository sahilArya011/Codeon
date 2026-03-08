import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const courses = [
  { title: 'Arduino Basics', progress: 65, lessons: 12, color: 'from-blue-500 to-primary' },
  { title: 'IoT Systems', progress: 30, lessons: 16, color: 'from-cyan-500 to-neon-blue' },
];

const recentProjects = [
  { title: 'Line Following Robot', status: 'Completed', date: 'Feb 2026' },
  { title: 'Weather Station', status: 'In Progress', date: 'Mar 2026' },
];

export default function StudentDashboard() {
  const { userData } = useAuth();

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Welcome */}
        <div className="glass-card p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-heading font-bold text-white">
                Welcome back, {userData?.name || 'Student'} 👋
              </h1>
              <p className="text-gray-400 mt-1">Continue your robotics journey</p>
            </div>
            <Link to="/messages" className="btn-primary text-sm">
              📩 Messages
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Stats */}
          <div className="md:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Enrolled Courses', value: '2', icon: '📚' },
                { label: 'Completed Projects', value: '1', icon: '🏆' },
                { label: 'Messages', value: '5', icon: '💬' },
              ].map((s, i) => (
                <div key={i} className="glass-card p-5 text-center">
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <p className="text-2xl font-heading font-bold text-white">{s.value}</p>
                  <p className="text-gray-500 text-xs mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Enrolled Courses */}
            <div>
              <h2 className="text-lg font-heading font-bold text-white mb-4">My Courses</h2>
              <div className="space-y-4">
                {courses.map((c, i) => (
                  <div key={i} className="glass-card p-6">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-heading font-semibold text-white">{c.title}</h3>
                      <span className="text-xs text-gray-400">{c.lessons} lessons</span>
                    </div>
                    <div className="w-full h-2 bg-dark-lighter rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${c.color} transition-all duration-1000`}
                        style={{ width: `${c.progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">{c.progress}% complete</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Recent Projects */}
            <div className="glass-card p-6">
              <h3 className="font-heading font-semibold text-white mb-4">My Projects</h3>
              <div className="space-y-3">
                {recentProjects.map((p, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-primary/10 last:border-0">
                    <div>
                      <p className="text-sm text-white">{p.title}</p>
                      <p className="text-xs text-gray-500">{p.date}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      p.status === 'Completed' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-6">
              <h3 className="font-heading font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/programs" className="block w-full text-left px-4 py-3 rounded-xl bg-white/5 text-sm text-gray-300 hover:bg-primary/10 hover:text-white transition-all">
                  📚 Browse Courses
                </Link>
                <Link to="/gallery" className="block w-full text-left px-4 py-3 rounded-xl bg-white/5 text-sm text-gray-300 hover:bg-primary/10 hover:text-white transition-all">
                  🤖 View Projects
                </Link>
                <Link to="/messages" className="block w-full text-left px-4 py-3 rounded-xl bg-white/5 text-sm text-gray-300 hover:bg-primary/10 hover:text-white transition-all">
                  💬 Send Message
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
