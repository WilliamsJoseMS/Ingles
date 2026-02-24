import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'motion/react';
import { resources } from '@/data/resources';
import { Filter, Lock, PlayCircle, FileText, Mic } from 'lucide-react';
import { cn } from '@/lib/utils';
import ExerciseModal from '@/components/ExerciseModal';

export default function Resources() {
  const { lang } = useOutletContext<{ lang: 'en' | 'es' }>();
  const [filter, setFilter] = useState('All');
  const [selectedExercise, setSelectedExercise] = useState<typeof resources[0] | null>(null);

  const categories = ['All', 'Grammar', 'Writing', 'Listening', 'Pronunciation'];

  const filteredResources = filter === 'All' 
    ? resources 
    : resources.filter(r => r.type === filter);

  const getIcon = (type: string) => {
    switch(type) {
      case 'Grammar': return <FileText className="w-5 h-5" />;
      case 'Writing': return <FileText className="w-5 h-5" />;
      case 'Listening': return <PlayCircle className="w-5 h-5" />;
      case 'Pronunciation': return <Mic className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-brand-black mb-4">
              {lang === 'en' ? 'Resources & Exercises' : 'Recursos y Ejercicios'}
            </h1>
            <p className="text-gray-600 max-w-2xl">
              {lang === 'en' 
                ? 'Practice makes perfect. Choose your skill and start learning.' 
                : 'La práctica hace al maestro. Elige tu habilidad y empieza a aprender.'}
            </p>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                  filter === cat 
                    ? "bg-brand-black text-white" 
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="border border-gray-200 rounded-xl p-6 hover:border-brand-orange/50 transition-colors group relative overflow-hidden"
            >
              {resource.access === 'Premium' && (
                <div className="absolute top-0 right-0 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-bl-xl z-10 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Premium
                </div>
              )}
              
              <div className="w-10 h-10 bg-brand-gray rounded-lg flex items-center justify-center text-brand-blue mb-4 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                {getIcon(resource.type)}
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{resource.type}</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span className="text-xs font-bold text-brand-green">{resource.level}</span>
              </div>
              
              <h3 className="text-lg font-bold text-brand-black mb-2 group-hover:text-brand-orange transition-colors">
                {resource.title[lang]}
              </h3>
              
              <p className="text-gray-500 text-sm mb-6">
                {resource.description[lang]}
              </p>
              
              <button 
                onClick={() => resource.access !== 'Premium' && setSelectedExercise(resource)}
                className={cn(
                  "w-full py-2 rounded-lg font-semibold text-sm transition-colors",
                  resource.access === 'Premium'
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-brand-black text-white hover:bg-gray-800"
                )}>
                {resource.access === 'Premium' 
                  ? (lang === 'en' ? 'Unlock Access' : 'Desbloquear Acceso')
                  : (lang === 'en' ? 'Start Exercise' : 'Empezar Ejercicio')
                }
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <ExerciseModal 
        isOpen={!!selectedExercise} 
        onClose={() => setSelectedExercise(null)}
        title={selectedExercise?.title[lang] || ''}
        lang={lang}
      />
    </div>
  );
}
