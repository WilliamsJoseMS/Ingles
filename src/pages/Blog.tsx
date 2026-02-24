import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'motion/react';
import { blogPosts } from '@/data/blogPosts';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function Blog() {
  const { lang } = useOutletContext<{ lang: 'en' | 'es' }>();

  return (
    <div className="bg-brand-gray min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-black mb-4">
            {lang === 'en' ? 'Educational Blog' : 'Blog Educativo'}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {lang === 'en' 
              ? 'Short, effective lessons to improve your English daily.' 
              : 'Lecciones cortas y efectivas para mejorar tu inglés a diario.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title[lang]} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-blue">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 5 min read</span>
                </div>
                <h3 className="text-xl font-bold text-brand-black mb-2 group-hover:text-brand-orange transition-colors">
                  {post.title[lang]}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {post.excerpt[lang]}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-600">{post.level}</span>
                  <span className="text-brand-blue font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {lang === 'en' ? 'Read more' : 'Leer más'} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
