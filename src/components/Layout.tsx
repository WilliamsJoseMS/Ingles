import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, User, ChevronDown, Instagram, Youtube, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

type Language = 'en' | 'es';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [lang, setLang] = useState<Language>('es');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith('/en')) {
      setLang('en');
    } else {
      setLang('es');
    }
  }, [location]);

  const toggleLang = () => {
    const newLang = lang === 'en' ? 'es' : 'en';
    const newPath = location.pathname.replace(/^\/(en|es)/, `/${newLang}`);
    navigate(newPath);
  };

  const navItems = {
    en: [
      { name: 'Home', path: '/en' },
      { name: 'About', path: '/en/about' },
      { name: 'Blog', path: '/en/blog' },
      { name: 'Resources', path: '/en/resources' },
      { name: 'Videos', path: '/en/videos' },
      { name: 'Schedule', path: '/en/schedule' },
    ],
    es: [
      { name: 'Inicio', path: '/es' },
      { name: 'Sobre mí', path: '/es/about' },
      { name: 'Blog', path: '/es/blog' },
      { name: 'Recursos', path: '/es/resources' },
      { name: 'Videos', path: '/es/videos' },
      { name: 'Agendar', path: '/es/schedule' },
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to={`/${lang}`} className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-orange to-brand-blue rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:shadow-lg transition-all">
                S
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none tracking-tight">Spanglish</span>
                <span className="text-xs text-gray-500 font-medium tracking-widest uppercase">Teacher</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems[lang].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-brand-orange",
                    location.pathname === item.path ? "text-brand-orange" : "text-gray-600"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4">
              <button 
                onClick={toggleLang}
                className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-brand-blue transition-colors px-3 py-1.5 rounded-full border border-gray-200 hover:border-brand-blue/30"
              >
                <Globe className="w-4 h-4" />
                {lang.toUpperCase()}
              </button>
              
              <button 
                onClick={() => navigate(`/${lang}/login`)}
                className="flex items-center gap-2 bg-brand-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors shadow-sm"
              >
                <User className="w-4 h-4" />
                {lang === 'en' ? 'Student Portal' : 'Portal Alumno'}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 top-20 z-40 bg-white border-t border-gray-100 p-4"
          >
            <nav className="flex flex-col gap-4">
              {navItems[lang].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-gray-800 py-2 border-b border-gray-50"
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col gap-4 mt-4">
                <button 
                  onClick={() => { toggleLang(); setIsMenuOpen(false); }}
                  className="flex items-center justify-between text-lg font-medium text-gray-800 py-2"
                >
                  <span>Language / Idioma</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">{lang.toUpperCase()}</span>
                </button>
                <button className="w-full bg-brand-orange text-white py-3 rounded-xl font-bold mt-4">
                  {lang === 'en' ? 'Access Student Portal' : 'Acceder al Portal'}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet context={{ lang }} />
      </main>

      {/* Footer */}
      <footer className="bg-brand-black text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center text-white font-bold">S</div>
                <span className="font-bold text-xl">Spanglish Teacher</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {lang === 'en' 
                  ? "Helping you bridge the gap between Spanglish and real fluency."
                  : "Ayudándote a cruzar el puente del Spanglish a la fluidez real."}
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="col-span-1">
              <h3 className="font-bold text-lg mb-6">{lang === 'en' ? 'Explore' : 'Explora'}</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><Link to={`/${lang}/blog`} className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link to={`/${lang}/resources`} className="hover:text-white transition-colors">{lang === 'en' ? 'Resources' : 'Recursos'}</Link></li>
                <li><Link to={`/${lang}/videos`} className="hover:text-white transition-colors">Videos</Link></li>
              </ul>
            </div>

            <div className="col-span-1">
              <h3 className="font-bold text-lg mb-6">{lang === 'en' ? 'Legal' : 'Legal'}</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">{lang === 'en' ? 'Privacy Policy' : 'Política de Privacidad'}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{lang === 'en' ? 'Terms of Service' : 'Términos de Servicio'}</a></li>
              </ul>
            </div>

            <div className="col-span-1">
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <h3 className="font-bold text-lg mb-2">{lang === 'en' ? 'Student?' : '¿Eres alumno?'}</h3>
                <p className="text-gray-400 text-sm mb-4">
                  {lang === 'en' ? 'Access your dashboard and materials.' : 'Accede a tu panel y materiales.'}
                </p>
                <button className="w-full py-2 bg-brand-blue hover:bg-blue-700 transition-colors rounded-lg font-medium text-sm">
                  {lang === 'en' ? 'Login to Portal' : 'Entrar al Portal'}
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} Spanglish Teacher. All rights reserved.</p>
            <p>Designed with ❤️ for language learners.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
