import React, { useState } from 'react';
import { useNavigate, useOutletContext, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
  const { lang } = useOutletContext<{ lang: 'en' | 'es' }>();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - just navigate to dashboard
    navigate(`/${lang}/dashboard`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-gray py-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl"
      >
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-brand-orange rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-4">
            S
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900">
            {lang === 'en' ? 'Student Portal' : 'Portal del Alumno'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {lang === 'en' ? 'Sign in to access your lessons' : 'Inicia sesión para ver tus lecciones'}
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div className="relative">
              <User className="absolute top-3 left-3 text-gray-400 w-5 h-5" />
              <input
                type="email"
                required
                className="appearance-none rounded-none relative block w-full px-10 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-brand-orange focus:border-brand-orange focus:z-10 sm:text-sm"
                placeholder={lang === 'en' ? 'Email address' : 'Correo electrónico'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <Lock className="absolute top-3 left-3 text-gray-400 w-5 h-5" />
              <input
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-10 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-brand-orange focus:border-brand-orange focus:z-10 sm:text-sm"
                placeholder={lang === 'en' ? 'Password' : 'Contraseña'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-brand-blue hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors"
            >
              {lang === 'en' ? 'Sign in' : 'Entrar'}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>
        
        <div className="text-center mt-4">
          <Link to={`/${lang}`} className="text-sm text-brand-orange hover:underline">
            {lang === 'en' ? 'Back to Home' : 'Volver al Inicio'}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
