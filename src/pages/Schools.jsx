import { useState } from 'react';

export default function Schools() {
  const [formData, setFormData] = useState({
    schoolName: '', contact: '', email: '', city: '', request: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // TODO: Save to Firebase /schools
  };

  return (
    <div className="pt-20">
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">
            School Partnerships
          </p>
          <h1 className="section-title mb-4">Partner Your School</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Bring a robotics lab to your school. We provide curriculum, hardware kits, 
            teacher training, and a 3D learning platform.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: '🔬', title: 'Robotics Lab Setup', desc: 'Complete lab infrastructure with Arduino kits, sensors, and tools.' },
              { icon: '📚', title: 'Ready Curriculum', desc: 'Structured courses aligned with STEM education standards.' },
              { icon: '👨‍🏫', title: 'Teacher Training', desc: 'Professional development programs for your faculty.' },
            ].map((b, i) => (
              <div key={i} className="glass-card p-8 text-center">
                <div className="text-4xl mb-4">{b.icon}</div>
                <h3 className="text-lg font-heading font-bold text-white mb-2">{b.title}</h3>
                <p className="text-gray-400 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>

          {/* Registration Form */}
          <div className="max-w-2xl mx-auto">
            <div className="glass-card p-10">
              <h2 className="text-2xl font-heading font-bold text-white mb-6 text-center">
                Register Your School
              </h2>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-heading font-bold text-white mb-2">Request Submitted!</h3>
                  <p className="text-gray-400">Our team will contact you within 48 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">School Name</label>
                    <input
                      type="text" required
                      className="input-field"
                      value={formData.schoolName}
                      onChange={e => setFormData({...formData, schoolName: e.target.value})}
                      placeholder="Enter school name"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Contact Person</label>
                      <input
                        type="text" required
                        className="input-field"
                        value={formData.contact}
                        onChange={e => setFormData({...formData, contact: e.target.value})}
                        placeholder="Principal / HOD name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Email</label>
                      <input
                        type="email" required
                        className="input-field"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        placeholder="school@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">City</label>
                    <input
                      type="text" required
                      className="input-field"
                      value={formData.city}
                      onChange={e => setFormData({...formData, city: e.target.value})}
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Request Details</label>
                    <textarea
                      rows={4}
                      className="input-field resize-none"
                      value={formData.request}
                      onChange={e => setFormData({...formData, request: e.target.value})}
                      placeholder="Tell us about your school and requirements..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full !py-4">
                    Submit Partnership Request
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
