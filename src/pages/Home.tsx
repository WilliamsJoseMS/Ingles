import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Play, BookOpen, CheckCircle } from 'lucide-react';

export default function Home() {
  const { lang } = useOutletContext<{ lang: 'en' | 'es' }>();

  const content = {
    en: {
      hero: {
        title: "From Spanglish to",
        highlight: "Real Mastery",
        subtitle: "Personalized coaching to help you speak with confidence, reduce your accent, and master the nuances of the language.",
        cta: "Book a Trial Class",
        secondary: "Explore Resources"
      },
      stats: [
        { value: "+4000", label: "Hours Taught" },
        { value: "+180", label: "Happy Students" },
        { value: "8 Years", label: "Experience" }
      ],
      features: [
        { title: "Micro-Learning", desc: "Short, effective lessons you can do daily.", icon: <BookOpen className="w-6 h-6 text-brand-orange" /> },
        { title: "Real Feedback", desc: "Get personalized corrections on your speaking.", icon: <CheckCircle className="w-6 h-6 text-brand-blue" /> },
        { title: "Video Library", desc: "Hundreds of shorts explaining common mistakes.", icon: <Play className="w-6 h-6 text-brand-green" /> }
      ]
    },
    es: {
      hero: {
        title: "Del Spanglish al",
        highlight: "Dominio Real",
        subtitle: "Coaching personalizado para ayudarte a hablar con confianza, reducir tu acento y dominar los matices del idioma.",
        cta: "Reserva Clase de Prueba",
        secondary: "Explorar Recursos"
      },
      stats: [
        { value: "+4000", label: "Horas de Clase" },
        { value: "+180", label: "Alumnos Felices" },
        { value: "8 Años", label: "Experiencia" }
      ],
      features: [
        { title: "Micro-Learning", desc: "Lecciones cortas y efectivas para hacer a diario.", icon: <BookOpen className="w-6 h-6 text-brand-orange" /> },
        { title: "Feedback Real", desc: "Recibe correcciones personalizadas de tu habla.", icon: <CheckCircle className="w-6 h-6 text-brand-blue" /> },
        { title: "Videoteca", desc: "Cientos de shorts explicando errores comunes.", icon: <Play className="w-6 h-6 text-brand-green" /> }
      ]
    }
  };

  const t = content[lang];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 text-brand-orange font-semibold text-sm mb-6">
                <Star className="w-4 h-4 fill-brand-orange" />
                {lang === 'en' ? 'Certified Language Coach' : 'Coach de Idiomas Certificada'}
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-brand-black mb-6 leading-tight">
                {t.hero.title} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-blue">
                  {t.hero.highlight}
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                {t.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-brand-orange text-white rounded-full font-bold text-lg hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                  {t.hero.cta} <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-8 py-4 bg-gray-100 text-brand-black rounded-full font-bold text-lg hover:bg-gray-200 transition-all flex items-center justify-center">
                  {t.hero.secondary}
                </button>
              </div>
              
              <div className="mt-12 flex items-center gap-8">
                {t.stats.map((stat, i) => (
                  <div key={i}>
                    <p className="text-3xl font-bold text-brand-black">{stat.value}</p>
                    <p className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white rotate-3 hover:rotate-0 transition-transform duration-500">
                 <img 
                   src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" 
                   alt="Teacher" 
                   className="w-full h-auto object-cover"
                 />
              </div>
              {/* Decorative elements */}
              <div className="absolute top-10 -right-10 w-32 h-32 bg-brand-blue/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-orange/20 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
