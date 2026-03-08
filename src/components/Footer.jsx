import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-dark border-t border-primary/10">
      {/* Neon line */}
      <div className="neon-line w-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">C</span>
              </div>
              <span className="text-xl font-heading font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                CODEON
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              From Books to Bots. India's premier robotics learning platform for the future of education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Programs', 'Projects', 'Schools', 'Contact'].map(item => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase()}`} className="text-sm text-gray-500 hover:text-primary transition-colors">
                    {item === 'Projects' ? 'Project Gallery' : item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Programs</h4>
            <ul className="space-y-2">
              {['Arduino Basics', 'IoT Systems', 'AI & Robotics', 'Competitions'].map(item => (
                <li key={item}>
                  <span className="text-sm text-gray-500">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <span className="text-primary">📧</span> hello@codeon.in
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">📱</span> +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">📍</span> New Delhi, India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © 2026 CODEON. From Books to Bots. All rights reserved.
          </p>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn', 'Instagram', 'YouTube'].map(s => (
              <a key={s} href="#" className="text-gray-600 hover:text-primary text-sm transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
