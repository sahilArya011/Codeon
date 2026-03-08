import { useState } from 'react';

const projects = [
  {
    title: 'Line Following Robot',
    student: 'Arjun S.',
    school: 'DPS New Delhi',
    desc: 'An Arduino-based robot that follows a black line using IR sensors with PID control.',
    tags: ['Arduino', 'Sensors', 'PID'],
    color: 'from-blue-500/30 to-primary/30',
  },
  {
    title: 'Smart Home System',
    student: 'Priya M.',
    school: 'KV Bangalore',
    desc: 'IoT-based home automation system controlled via a mobile app and voice commands.',
    tags: ['ESP32', 'IoT', 'App'],
    color: 'from-cyan-500/30 to-neon-blue/30',
  },
  {
    title: 'Gesture Controlled Car',
    student: 'Rahul K.',
    school: 'DAV Pune',
    desc: 'A wireless car controlled by hand gestures using an accelerometer and RF module.',
    tags: ['Arduino', 'RF', 'Accelerometer'],
    color: 'from-purple-500/30 to-secondary/30',
  },
  {
    title: 'Plant Watering Bot',
    student: 'Sneha R.',
    school: 'St. Xavier\'s Mumbai',
    desc: 'Automated plant watering system that monitors soil moisture and waters plants automatically.',
    tags: ['Arduino', 'Sensors', 'Pump'],
    color: 'from-green-500/30 to-emerald-500/30',
  },
  {
    title: 'Obstacle Avoidance Drone',
    student: 'Karthik V.',
    school: 'PSBB Chennai',
    desc: 'A mini drone with ultrasonic sensors that autonomously avoids obstacles in flight.',
    tags: ['Drone', 'Ultrasonic', 'Flight'],
    color: 'from-orange-500/30 to-amber-500/30',
  },
  {
    title: 'AI Face Detection Lock',
    student: 'Ananya P.',
    school: 'Modern School Delhi',
    desc: 'A smart door lock that uses camera-based face recognition for secure access.',
    tags: ['Raspberry Pi', 'OpenCV', 'AI'],
    color: 'from-pink-500/30 to-rose-500/30',
  },
];

const filters = ['All', 'Arduino', 'IoT', 'AI', 'Sensors'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.tags.some(t => t.toLowerCase().includes(activeFilter.toLowerCase())));

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">
            Student Showcase
          </p>
          <h1 className="section-title mb-4">Projects Gallery</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore amazing robotics projects built by CODEON students across India.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === f
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, i) => (
              <div key={i} className="glass-card overflow-hidden group">
                {/* Image placeholder */}
                <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                  <span className="text-6xl opacity-50 group-hover:scale-110 transition-transform duration-500">
                    🤖
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-card to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-heading font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    {project.student} • {project.school}
                  </p>
                  <p className="text-gray-400 text-sm mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 rounded-md text-xs bg-primary/10 text-primary font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Project CTA */}
      <section className="py-24 bg-dark-lighter/30">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold text-white mb-4">
            Built Something Awesome?
          </h2>
          <p className="text-gray-400 mb-8">
            Showcase your robotics project to the CODEON community. Login and submit your project.
          </p>
          <a href="/login" className="btn-primary">Submit Your Project →</a>
        </div>
      </section>
    </div>
  );
}
