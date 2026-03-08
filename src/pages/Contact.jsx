import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // TODO: Save to Firebase
  };

  return (
    <div className="pt-20">
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">
            Get in Touch
          </p>
          <h1 className="section-title mb-4">Contact Us</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and 
            we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: '📧', title: 'Email', info: 'hello@codeon.in', sub: 'We reply within 24 hrs' },
              { icon: '📱', title: 'Phone', info: '+91 98765 43210', sub: 'Mon-Sat, 9am-6pm' },
              { icon: '📍', title: 'Office', info: 'New Delhi, India', sub: 'Visit by appointment' },
            ].map((c, i) => (
              <div key={i} className="glass-card p-8 text-center">
                <div className="text-3xl mb-3">{c.icon}</div>
                <h3 className="font-heading font-bold text-white mb-1">{c.title}</h3>
                <p className="text-primary font-medium">{c.info}</p>
                <p className="text-gray-500 text-sm mt-1">{c.sub}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="glass-card p-10">
              <h2 className="text-2xl font-heading font-bold text-white mb-6 text-center">Send a Message</h2>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-4">📬</div>
                  <h3 className="text-xl font-heading font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-400">Thank you! We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Name</label>
                      <input type="text" required className="input-field"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Email</label>
                      <input type="email" required className="input-field"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Subject</label>
                    <input type="text" required className="input-field"
                      value={formData.subject}
                      onChange={e => setFormData({...formData, subject: e.target.value})}
                      placeholder="What's this about?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Message</label>
                    <textarea rows={5} required className="input-field resize-none"
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us more..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full !py-4">
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
