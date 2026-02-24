import React from 'react';
import { useOutletContext } from 'react-router-dom';

export default function PlaceholderPage({ title }: { title: string }) {
  const { lang } = useOutletContext<{ lang: 'en' | 'es' }>();
  
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-brand-gray p-8">
      <h1 className="text-4xl font-bold text-brand-black mb-4">{title}</h1>
      <p className="text-gray-600 text-lg">
        {lang === 'en' ? 'This section is under development.' : 'Esta sección está en desarrollo.'}
      </p>
    </div>
  );
}
