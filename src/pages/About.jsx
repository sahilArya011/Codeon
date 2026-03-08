import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">
              About CODEON
            </p>
            <h1 className="section-title mb-6">From Books to Bots</h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              CODEON is India's pioneering robotics education platform, transforming how students learn 
              technology. We believe every student deserves access to hands-on robotics education, 
              regardless of their school or location.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card p-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-2xl mb-6">
                🎯
              </div>
              <h3 className="text-2xl font-heading font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To democratize robotics education across India by providing schools with cutting-edge 
                curriculum, interactive 3D learning tools, and a collaborative platform that connects 
                students, teachers, and institutions.
              </p>
            </div>

            <div className="glass-card p-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-neon-cyan/20 flex items-center justify-center text-2xl mb-6">
                🔮
              </div>
              <h3 className="text-2xl font-heading font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                A future where every Indian school has a robotics lab, every student can build 
                smart devices, and the next generation of innovators is shaped through practical, 
                technology-driven education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-dark-lighter/30">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-center mb-16">What Drives Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '💡', title: 'Innovation First', desc: 'We use 3D interfaces, real-time collaboration, and AI-powered tools to make learning futuristic.' },
              { icon: '🤝', title: 'Inclusive Access', desc: 'Robotics education should not be a privilege. We partner with schools to bring labs to every classroom.' },
              { icon: '🚀', title: 'Hands-On Learning', desc: 'Students learn by building. Every course is project-based with real hardware and real outcomes.' },
              { icon: '🌍', title: 'Community Driven', desc: 'A growing network of students, teachers, and schools sharing knowledge and inspiration.' },
              { icon: '📈', title: 'Future Ready', desc: 'Our curriculum is designed for the jobs of tomorrow — AI, IoT, automation, and beyond.' },
              { icon: '🏆', title: 'Excellence', desc: 'We push for the highest quality in content, platform experience, and student outcomes.' },
            ].map((v, i) => (
              <div key={i} className="glass-card p-8 text-center group">
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300">{v.icon}</div>
                <h3 className="text-lg font-heading font-bold text-white mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Join the Robotics Revolution
          </h2>
          <p className="text-gray-400 mb-8">
            Whether you're a student, teacher, or school — there's a place for you at CODEON.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary">Get Started</Link>
            <Link to="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
