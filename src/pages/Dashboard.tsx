import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'motion/react';
import { BarChart, BookOpen, Clock, Award } from 'lucide-react';

export default function Dashboard() {
  const { lang } = useOutletContext<{ lang: 'en' | 'es' }>();

  const stats = [
    { label: lang === 'en' ? 'Lessons Completed' : 'Lecciones Completadas', value: '12', icon: <BookOpen className="w-6 h-6 text-brand-blue" /> },
    { label: lang === 'en' ? 'Hours Practiced' : 'Horas Practicadas', value: '8.5', icon: <Clock className="w-6 h-6 text-brand-orange" /> },
    { label: lang === 'en' ? 'Current Level' : 'Nivel Actual', value: 'B1', icon: <BarChart className="w-6 h-6 text-brand-green" /> },
  ];

  return (
    <div className="bg-brand-gray min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-black">
            {lang === 'en' ? 'Welcome back, Student!' : '¡Hola de nuevo, Alumno!'}
          </h1>
          <p className="text-gray-600">
            {lang === 'en' ? 'Here is your progress overview.' : 'Aquí tienes un resumen de tu progreso.'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm flex items-center gap-4"
            >
              <div className="p-3 bg-gray-50 rounded-lg">
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-black">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Activity & Recommended */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-400" />
              {lang === 'en' ? 'Recent Activity' : 'Actividad Reciente'}
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-orange" />
                    <div>
                      <p className="font-medium text-sm">Pronunciation Practice: TH Sound</p>
                      <p className="text-xs text-gray-400">2 days ago</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-brand-green bg-green-50 px-2 py-1 rounded">Completed</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-gray-400" />
              {lang === 'en' ? 'Recommended for You' : 'Recomendado para Ti'}
            </h3>
            <div className="space-y-4">
               <div className="p-4 bg-brand-blue/5 rounded-lg border border-brand-blue/10">
                 <h4 className="font-bold text-brand-blue mb-1">Advanced Grammar: Conditionals</h4>
                 <p className="text-sm text-gray-600 mb-3">Master the 2nd and 3rd conditionals with this interactive quiz.</p>
                 <button className="text-sm font-semibold text-brand-blue hover:underline">
                   {lang === 'en' ? 'Start Now' : 'Empezar Ahora'}
                 </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
