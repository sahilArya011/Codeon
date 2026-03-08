import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const students = [
  { name: 'Arjun S.', course: 'Arduino Basics', progress: 80, status: 'Active' },
  { name: 'Priya M.', course: 'IoT Systems', progress: 45, status: 'Active' },
  { name: 'Rahul K.', course: 'Arduino Basics', progress: 92, status: 'Active' },
  { name: 'Sneha R.', course: 'AI & Robotics', progress: 30, status: 'New' },
];

const lessons = [
  { title: 'Arduino: LED Projects', date: 'Mar 5, 2026', students: 15 },
  { title: 'IoT: ESP32 WiFi Setup', date: 'Mar 8, 2026', students: 12 },
];

export default function TeacherDashboard() {
  const { userData } = useAuth();

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="glass-card p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-heading font-bold text-white">
                Teacher Dashboard, {userData?.name || 'Teacher'} 🎓
              </h1>
              <p className="text-gray-400 mt-1">Manage your students and courses</p>
            </div>
            <div className="flex gap-3">
              <Link to="/messages" className="btn-outline text-sm !px-4 !py-2">📩 Messages</Link>
              <button className="btn-primary text-sm !px-4 !py-2">+ Upload Lesson</button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Students', value: '24', icon: '👥' },
            { label: 'Active Courses', value: '3', icon: '📚' },
            { label: 'Lessons Uploaded', value: '18', icon: '📝' },
            { label: 'Unread Messages', value: '7', icon: '💬' },
          ].map((s, i) => (
            <div key={i} className="glass-card p-5 text-center">
              <div className="text-2xl mb-2">{s.icon}</div>
              <p className="text-2xl font-heading font-bold text-white">{s.value}</p>
              <p className="text-gray-500 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Student List */}
          <div className="md:col-span-2">
            <div className="glass-card p-6">
              <h2 className="text-lg font-heading font-bold text-white mb-4">Your Students</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-primary/10">
                      <th className="text-left py-3 text-gray-400 font-medium">Student</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Course</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Progress</th>
                      <th className="text-right py-3 text-gray-400 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((s, i) => (
                      <tr key={i} className="border-b border-primary/5 hover:bg-white/5 transition-colors">
                        <td className="py-3 text-white">{s.name}</td>
                        <td className="py-3 text-gray-400">{s.course}</td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 bg-dark-lighter rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                                style={{ width: `${s.progress}%` }} />
                            </div>
                            <span className="text-xs text-gray-500">{s.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 text-right">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            s.status === 'Active' ? 'bg-success/20 text-success' : 'bg-accent/20 text-accent'
                          }`}>{s.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Recent Lessons */}
          <div>
            <div className="glass-card p-6">
              <h3 className="font-heading font-semibold text-white mb-4">Recent Lessons</h3>
              <div className="space-y-4">
                {lessons.map((l, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-white font-medium">{l.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{l.date} • {l.students} students</p>
                  </div>
                ))}
              </div>
              <button className="btn-ghost text-sm w-full mt-4">View All Lessons</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
