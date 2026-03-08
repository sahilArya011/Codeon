import { useAuth } from '../../contexts/AuthContext';

const users = [
  { name: 'Arjun S.', role: 'student', email: 'arjun@email.com', date: 'Jan 2026', status: 'Active' },
  { name: 'Dr. Sharma', role: 'teacher', email: 'sharma@school.in', date: 'Dec 2025', status: 'Active' },
  { name: 'DPS Delhi', role: 'school', email: 'admin@dps.in', date: 'Nov 2025', status: 'Pending' },
  { name: 'Priya M.', role: 'student', email: 'priya@email.com', date: 'Feb 2026', status: 'Active' },
];

const pendingSchools = [
  { name: 'St. Xavier\'s Mumbai', contact: 'principal@xaviers.in', date: 'Mar 2026' },
  { name: 'KV Hyderabad', contact: 'hod@kvhyd.in', date: 'Mar 2026' },
];

export default function AdminPanel() {
  const { userData } = useAuth();

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="glass-card p-8 mb-8 bg-gradient-to-r from-primary/10 to-secondary/10">
          <h1 className="text-2xl font-heading font-bold text-white">
            Admin Panel ⚡
          </h1>
          <p className="text-gray-400 mt-1">Manage the CODEON platform</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Users', value: '543', icon: '👥', color: 'text-primary' },
            { label: 'Students', value: '420', icon: '🎓', color: 'text-accent' },
            { label: 'Teachers', value: '45', icon: '👨‍🏫', color: 'text-secondary' },
            { label: 'Schools', value: '28', icon: '🏫', color: 'text-neon-cyan' },
            { label: 'Pending', value: '5', icon: '⏳', color: 'text-warning' },
          ].map((s, i) => (
            <div key={i} className="glass-card p-4 text-center">
              <div className="text-xl mb-1">{s.icon}</div>
              <p className={`text-xl font-heading font-bold ${s.color}`}>{s.value}</p>
              <p className="text-gray-500 text-xs">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Users Table */}
          <div className="md:col-span-2">
            <div className="glass-card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-heading font-bold text-white">Recent Users</h2>
                <button className="btn-ghost text-sm">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-primary/10">
                      <th className="text-left py-3 text-gray-400 font-medium">Name</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Role</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Email</th>
                      <th className="text-right py-3 text-gray-400 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, i) => (
                      <tr key={i} className="border-b border-primary/5 hover:bg-white/5 transition-colors">
                        <td className="py-3 text-white">{u.name}</td>
                        <td className="py-3">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            u.role === 'student' ? 'bg-primary/20 text-primary' :
                            u.role === 'teacher' ? 'bg-secondary/20 text-secondary' :
                            'bg-accent/20 text-accent'
                          }`}>{u.role}</span>
                        </td>
                        <td className="py-3 text-gray-400">{u.email}</td>
                        <td className="py-3 text-right">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            u.status === 'Active' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                          }`}>{u.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Pending Approvals */}
          <div>
            <div className="glass-card p-6">
              <h3 className="font-heading font-semibold text-white mb-4">🏫 Pending Approvals</h3>
              <div className="space-y-4">
                {pendingSchools.map((s, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-white font-medium">{s.name}</p>
                    <p className="text-xs text-gray-500">{s.contact}</p>
                    <p className="text-xs text-gray-600 mt-1">{s.date}</p>
                    <div className="flex gap-2 mt-3">
                      <button className="flex-1 py-1.5 rounded-lg bg-success/20 text-success text-xs font-medium hover:bg-success/30 transition-colors">
                        Approve
                      </button>
                      <button className="flex-1 py-1.5 rounded-lg bg-danger/20 text-danger text-xs font-medium hover:bg-danger/30 transition-colors">
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Health */}
            <div className="glass-card p-6 mt-8">
              <h3 className="font-heading font-semibold text-white mb-4">Platform Monitor</h3>
              <div className="space-y-3">
                {[
                  { label: 'Firebase Auth', status: 'Operational', ok: true },
                  { label: 'Realtime DB', status: 'Operational', ok: true },
                  { label: 'Hosting', status: 'Operational', ok: true },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2">
                    <span className="text-sm text-gray-400">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${item.ok ? 'bg-success' : 'bg-danger'}`} />
                      <span className="text-xs text-gray-500">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
