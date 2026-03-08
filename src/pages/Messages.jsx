import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { database } from '../firebase';
import { ref, onValue } from 'firebase/database';
import ChatWindow from '../components/ChatWindow';

export default function Messages() {
  const { currentUser, userRole } = useAuth();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const usersRef = ref(database, 'users');
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const list = [];
      snapshot.forEach((child) => {
        if (child.key !== currentUser?.uid) {
          list.push({ uid: child.key, ...child.val() });
        }
      });
      setUsers(list);
    });
    return () => unsubscribe();
  }, [currentUser]);

  // Filter contacts based on role
  const filteredUsers = users.filter(u => {
    if (userRole === 'student') return u.role === 'teacher';
    if (userRole === 'teacher') return u.role === 'student';
    if (userRole === 'school') return u.role === 'admin';
    if (userRole === 'admin') return true;
    return true;
  });

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-heading font-bold text-white mb-6">Messages</h1>

        <div className="glass-card overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
          <div className="flex h-full">
            {/* Contact List */}
            <div className="w-72 border-r border-primary/10 overflow-y-auto">
              <div className="p-4">
                <h3 className="text-sm font-heading font-semibold text-gray-400 mb-3">
                  {userRole === 'student' ? 'Teachers' :
                   userRole === 'teacher' ? 'Students' :
                   userRole === 'school' ? 'Admins' : 'All Users'}
                </h3>
              </div>
              {filteredUsers.length === 0 ? (
                <div className="p-4 text-center">
                  <p className="text-gray-500 text-sm">No contacts yet</p>
                  <p className="text-gray-600 text-xs mt-1">Users will appear here after registration</p>
                </div>
              ) : (
                filteredUsers.map(user => (
                  <button
                    key={user.uid}
                    onClick={() => setSelectedUser(user)}
                    className={`w-full flex items-center gap-3 p-4 hover:bg-white/5 transition-all ${
                      selectedUser?.uid === user.uid ? 'bg-primary/10 border-r-2 border-primary' : ''
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">{user.name?.charAt(0) || '?'}</span>
                    </div>
                    <div className="text-left min-w-0">
                      <p className="text-sm text-white font-medium truncate">{user.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                    </div>
                  </button>
                ))
              )}
            </div>

            {/* Chat Area */}
            <ChatWindow chatWith={selectedUser} />
          </div>
        </div>
      </div>
    </div>
  );
}
