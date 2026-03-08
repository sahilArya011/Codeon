import { useState, useEffect, useRef, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Robot3D from '../components/Robot3D';
import ParticleField from '../components/ParticleField';

function TypewriterText({ text, speed = 50 }) {
  const [displayed, setDisplayed] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayed(prev => prev + text[index]);
        setIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    }
  }, [index, text, speed]);

  return (
    <span>
      {displayed}
      <span className="animate-pulse text-accent">|</span>
    </span>
  );
}

const programs = [
  {
    icon: '🤖',
    title: 'Arduino Basics',
    desc: 'Learn microcontroller programming from scratch with hands-on projects.',
    color: 'from-blue-500/20 to-primary/20',
  },
  {
    icon: '🌐',
    title: 'IoT Systems',
    desc: 'Connect devices to the internet and build smart solutions.',
    color: 'from-cyan-500/20 to-neon-blue/20',
  },
  {
    icon: '🧠',
    title: 'AI & Robotics',
    desc: 'Integrate machine learning with robots for intelligent automation.',
    color: 'from-purple-500/20 to-secondary/20',
  },
];

const stats = [
  { value: '500+', label: 'Students' },
  { value: '50+', label: 'Schools' },
  { value: '100+', label: 'Projects' },
  { value: '20+', label: 'Courses' },
];

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setMousePos({ x, y });
    }
  };

  return (
    <div className="overflow-hidden">
      {/* === HERO SECTION === */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative min-h-screen flex items-center justify-center pt-20"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark to-dark-lighter" />
        <div className="absolute inset-0 bg-grid-pattern bg-[length:60px_60px] opacity-30" />

        {/* 3D Canvas */}
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
            <pointLight position={[-3, 2, 3]} intensity={0.8} color="#6A5AE0" />
            <pointLight position={[3, -2, -3]} intensity={0.5} color="#38BDF8" />
            <Suspense fallback={null}>
              <Robot3D mousePos={mousePos} />
              <ParticleField count={300} />
            </Suspense>
          </Canvas>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pointer-events-none">
          {/* Speech Bubble */}
          <div className="inline-block glass rounded-2xl px-6 py-4 mb-8 animate-fade-in">
            <p className="text-lg md:text-xl font-heading text-white">
              <TypewriterText text='Welcome to CODEON – From Books to Bots' speed={60} />
            </p>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black mb-6 leading-tight animate-slide-up">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              CODEON
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto animate-slide-up animate-delay-200">
            India's futuristic robotics learning platform. From Arduino to AI, 
            unlock the power of technology in every classroom.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animate-delay-300 pointer-events-auto">
            <Link to="/register" className="btn-primary text-lg !px-8 !py-4">
              🚀 Start Learning
            </Link>
            <Link to="/programs" className="btn-outline text-lg !px-8 !py-4">
              Explore Programs
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-primary animate-pulse" />
          </div>
        </div>
      </section>

      {/* === STATS SECTION === */}
      <section className="relative py-16 bg-dark-lighter/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="glass-card p-6 text-center">
                <p className="text-3xl md:text-4xl font-heading font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-gray-400 mt-1 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === PROGRAMS SECTION === */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">
              What we teach
            </p>
            <h2 className="section-title mb-4">Robotics Programs</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Hands-on robotics education designed for students of all ages.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((prog, i) => (
              <div key={i} className="glass-card p-8 group">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${prog.color} flex items-center justify-center text-3xl mb-6
                                group-hover:scale-110 transition-transform duration-300`}>
                  {prog.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3">{prog.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{prog.desc}</p>
                <Link to="/programs" className="inline-flex items-center gap-2 mt-4 text-primary text-sm font-medium
                         hover:gap-3 transition-all duration-300">
                  Learn more <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === WHY CODEON === */}
      <section className="relative py-24 bg-dark-lighter/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">
                Why CODEON?
              </p>
              <h2 className="section-title mb-6">Building India's Robotics Future</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                CODEON bridges the gap between traditional education and cutting-edge technology. 
                We bring robotics labs to schools, connect students with expert teachers, 
                and create a community of young innovators.
              </p>
              <ul className="space-y-4">
                {[
                  '3D interactive learning environment',
                  'Real-time student-teacher collaboration',
                  'School partnership program',
                  'Project-based robotics curriculum',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-primary inline-block mt-8">
                Learn About Us →
              </Link>
            </div>

            <div className="glass-card p-8 aspect-square flex items-center justify-center">
              <div className="w-full h-full rounded-xl overflow-hidden">
                <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                  <ambientLight intensity={0.5} />
                  <pointLight position={[3, 3, 3]} intensity={1} color="#6A5AE0" />
                  <Suspense fallback={null}>
                    <Robot3D mousePos={{ x: 0, y: 0 }} />
                  </Suspense>
                  <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
                </Canvas>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === CTA SECTION === */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="glass-card p-12 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
                Ready to Start Building Robots?
              </h2>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                Join thousands of students already learning robotics with CODEON. 
                Your future in technology starts here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register" className="btn-primary text-lg !px-8 !py-4">
                  🎯 Join Now – It's Free
                </Link>
                <Link to="/schools" className="btn-outline text-lg !px-8 !py-4">
                  Partner Your School
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
