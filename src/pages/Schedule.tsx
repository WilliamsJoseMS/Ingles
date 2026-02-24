import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Calendar as CalendarIcon, Check } from 'lucide-react';

export default function Schedule() {
  const { lang } = useOutletContext<{ lang: 'en' | 'es' }>();

  return (
    <div className="bg-brand-gray min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-black mb-4">
            {lang === 'en' ? 'Book a Class' : 'Agenda tu Clase'}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {lang === 'en' 
              ? 'Choose the time that works best for you. Start your journey to fluency today.' 
              : 'Elige el horario que mejor te convenga. Comienza tu camino a la fluidez hoy.'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">
          <div className="p-8 md:w-1/3 bg-brand-blue text-white">
            <h3 className="text-xl font-bold mb-6">
              {lang === 'en' ? 'Why book a class?' : '¿Por qué agendar?'}
            </h3>
            <ul className="space-y-4">
              {[
                lang === 'en' ? 'Personalized Feedback' : 'Feedback Personalizado',
                lang === 'en' ? 'Native Pronunciation' : 'Pronunciación Nativa',
                lang === 'en' ? 'Tailored Curriculum' : 'Plan de Estudio a Medida',
                lang === 'en' ? 'Confidence Building' : 'Construcción de Confianza'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            
            <div className="mt-12 p-4 bg-white/10 rounded-xl">
              <p className="text-sm font-medium mb-2">
                {lang === 'en' ? 'Trial Class' : 'Clase de Prueba'}
              </p>
              <p className="text-2xl font-bold">$15 <span className="text-sm font-normal opacity-70">/ 30 min</span></p>
            </div>
          </div>
          
          <div className="p-8 md:w-2/3 flex items-center justify-center bg-gray-50">
            {/* Placeholder for Calendly */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <CalendarIcon className="w-8 h-8 text-gray-400" />
              </div>
              <h4 className="text-lg font-bold text-gray-700 mb-2">Calendly Integration</h4>
              <p className="text-gray-500 text-sm mb-6">
                {lang === 'en' 
                  ? 'The calendar widget would appear here.' 
                  : 'El widget de calendario aparecería aquí.'}
              </p>
              <button className="px-6 py-3 bg-brand-orange text-white rounded-lg font-bold hover:bg-orange-600 transition-colors">
                {lang === 'en' ? 'Open Calendar' : 'Abrir Calendario'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
