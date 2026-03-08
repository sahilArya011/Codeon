import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { database } from '../firebase';
import { ref, push, onValue, query, orderByChild } from 'firebase/database';

export default function ChatWindow({ chatWith }) {
  const { currentUser, userData } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!currentUser || !chatWith) return;

    const chatId = [currentUser.uid, chatWith.uid].sort().join('_');
    const chatRef = ref(database, `messages/${chatId}`);
    const q = query(chatRef, orderByChild('timestamp'));

    const unsubscribe = onValue(q, (snapshot) => {
      const msgs = [];
      snapshot.forEach((child) => {
        msgs.push({ id: child.key, ...child.val() });
      });
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [currentUser, chatWith]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !chatWith) return;

    const chatId = [currentUser.uid, chatWith.uid].sort().join('_');
    const chatRef = ref(database, `messages/${chatId}`);

    await push(chatRef, {
      senderID: currentUser.uid,
      senderName: userData?.name || 'User',
      receiverID: chatWith.uid,
      message: newMessage.trim(),
      timestamp: Date.now(),
    });

    setNewMessage('');
  };

  if (!chatWith) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">💬</div>
          <p className="text-gray-400">Select a conversation to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-primary/10 glass">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {chatWith.name?.charAt(0) || '?'}
            </span>
          </div>
          <div>
            <p className="text-white font-medium text-sm">{chatWith.name}</p>
            <p className="text-gray-500 text-xs">{chatWith.role}</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-500 text-sm">No messages yet. Say hello! 👋</p>
          </div>
        )}
        {messages.map((msg) => {
          const isMine = msg.senderID === currentUser.uid;
          return (
            <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm ${
                isMine
                  ? 'bg-gradient-to-r from-primary to-secondary text-white rounded-br-md'
                  : 'bg-dark-lighter text-gray-200 rounded-bl-md'
              }`}>
                <p>{msg.message}</p>
                <p className={`text-xs mt-1 ${isMine ? 'text-white/60' : 'text-gray-500'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="p-4 border-t border-primary/10">
        <div className="flex gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="input-field flex-1"
          />
          <button type="submit" className="btn-primary !px-6">
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
