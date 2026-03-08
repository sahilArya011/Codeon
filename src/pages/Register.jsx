import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const roles = [
  { value: 'student', label: '🎓 Student', desc: 'Learn robotics and build projects' },
  { value: 'teacher', label: '👨‍🏫 Teacher', desc: 'Manage students and teach courses' },
  { value: 'school', label: '🏫 School', desc: 'Register your school for partnerships' },
];

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    setLoading(true);
    try {
      await signup(email, password, name, role);
      navigate('/dashboard');
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Email already registered. Try logging in.');
      } else {
        setError('Registration failed. Please try again.');
      }
    }
    setLoading(false);
  };

  return (
    <div className="pt-20 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      
      <div className="w-full max-w-md relative">
        <div className="glass-card p-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-heading font-bold text-2xl">C</span>
            </div>
            <h1 className="text-2xl font-heading font-bold text-white">Join CODEON</h1>
            <p className="text-gray-500 text-sm mt-1">Create your account and start learning</p>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-xl bg-danger/10 border border-danger/20 text-danger text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Full Name</label>
              <input type="text" required className="input-field"
                value={name} onChange={e => setName(e.target.value)}
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Email</label>
              <input type="email" required className="input-field"
                value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Password</label>
              <input type="password" required className="input-field"
                value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••  (min 6 characters)"
              />
            </div>

            {/* Role Selector */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">I am a...</label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map(r => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`p-3 rounded-xl text-center transition-all duration-300 ${
                      role === r.value
                        ? 'bg-primary/20 border-2 border-primary text-white'
                        : 'bg-white/5 border-2 border-transparent text-gray-400 hover:border-primary/30'
                    }`}
                  >
                    <div className="text-xl mb-1">{r.label.split(' ')[0]}</div>
                    <div className="text-xs font-medium">{r.value.charAt(0).toUpperCase() + r.value.slice(1)}</div>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full !py-4 disabled:opacity-50">
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:text-secondary font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
