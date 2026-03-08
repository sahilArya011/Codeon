import { useState } from 'react';
import { Link } from 'react-router-dom';

const programs = [
  {
    id: 'arduino',
    icon: '🤖',
    title: 'Arduino Basics',
    level: 'Beginner',
    duration: '8 weeks',
    desc: 'Start your robotics journey with Arduino microcontrollers. Learn circuits, sensors, motors, and programming from scratch.',
    topics: ['Digital & Analog I/O', 'LED & Sensor Projects', 'Motor Control', 'Serial Communication', 'Mini Robot Build'],
    color: 'from-blue-500 to-primary',
  },
  {
    id: 'iot',
    icon: '🌐',
    title: 'IoT Systems',
    level: 'Intermediate',
    duration: '10 weeks',
    desc: 'Connect your robots to the cloud. Build IoT devices using ESP32, MQTT, and web dashboards.',
    topics: ['ESP32 & WiFi', 'MQTT Protocol', 'Cloud Dashboards', 'Smart Home Basics', 'Data Logging'],
    color: 'from-cyan-500 to-neon-blue',
  },
  {
    id: 'ai',
    icon: '🧠',
    title: 'AI & Robotics',
    level: 'Advanced',
    duration: '12 weeks',
    desc: 'Integrate machine learning with robots. Computer vision, path planning, and intelligent automation.',
    topics: ['Computer Vision', 'Object Detection', 'Path Planning', 'Voice Control', 'Autonomous Robot'],
    color: 'from-purple-500 to-secondary',
  },
  {
    id: 'competition',
    icon: '🏆',
    title: 'Competition Prep',
    level: 'All Levels',
    duration: '6 weeks',
    desc: 'Prepare for national and international robotics competitions. Strategy, design, and teamwork.',
    topics: ['Line Follower', 'Maze Solver', 'Sumo Bot', 'Team Strategy', 'Presentation Skills'],
    color: 'from-amber-500 to-orange-500',
  },
];

export default function Programs() {
  const [activeProgram, setActiveProgram] = useState(null);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">
            Our Curriculum
          </p>
          <h1 className="section-title mb-4">Robotics Programs</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From beginner to advanced — structured courses designed for hands-on learning 
            with real hardware and real-world projects.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((prog) => (
              <div
                key={prog.id}
                className={`glass-card p-8 cursor-pointer transition-all duration-500 ${
                  activeProgram === prog.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setActiveProgram(activeProgram === prog.id ? null : prog.id)}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${prog.color} flex items-center justify-center text-3xl
                                  opacity-90`}>
                    {prog.icon}
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary">
                      {prog.level}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-400">
                      {prog.duration}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-heading font-bold text-white mb-3">{prog.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{prog.desc}</p>

                {/* Expandable Topics */}
                <div className={`overflow-hidden transition-all duration-500 ${
                  activeProgram === prog.id ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}>
                  <div className="border-t border-primary/10 pt-4">
                    <p className="text-sm font-heading font-semibold text-white mb-3">What You'll Learn:</p>
                    <ul className="space-y-2">
                      {prog.topics.map((topic, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <Link to="/register" className="btn-primary inline-block mt-6 text-sm">
                      Enroll Now →
                    </Link>
                  </div>
                </div>

                <button className="text-primary text-sm font-medium mt-2">
                  {activeProgram === prog.id ? 'Show less ↑' : 'View topics ↓'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-24 bg-dark-lighter/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-title mb-12">Your Learning Path</h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent hidden md:block" />
            {['Start with Arduino Basics', 'Build IoT Connected Devices', 'Master AI & Robotics', 'Compete & Showcase'].map((step, i) => (
              <div key={i} className={`relative flex items-center gap-8 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="flex-1 glass-card p-6">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                      {i + 1}
                    </span>
                    <p className="text-white font-heading font-semibold">{step}</p>
                  </div>
                </div>
                <div className="hidden md:block w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50 z-10" />
                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
