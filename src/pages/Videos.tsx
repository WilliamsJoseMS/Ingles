import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'motion/react';
import { videos } from '@/data/videos';
import { Play } from 'lucide-react';

export default function Videos() {
  const { lang } = useOutletContext<{ lang: 'en' | 'es' }>();

  return (
    <div className="bg-black min-h-screen py-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            {lang === 'en' ? 'Video Library' : 'Videoteca'}
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {lang === 'en' 
              ? 'Quick tips to improve your pronunciation and grammar.' 
              : 'Consejos rápidos para mejorar tu pronunciación y gramática.'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="relative aspect-[9/16] bg-gray-900 rounded-xl overflow-hidden group cursor-pointer"
            >
              <img 
                src={video.thumbnail} 
                alt={video.title[lang]} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-bold text-sm mb-1 leading-tight">{video.title[lang]}</h3>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{video.views} views</span>
                  <span>{video.duration}</span>
                </div>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-brand-orange rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-white text-white ml-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
