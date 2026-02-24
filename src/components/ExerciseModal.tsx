import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

interface ExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  lang: 'en' | 'es';
}

export default function ExerciseModal({ isOpen, onClose, title, lang }: ExerciseModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
            <h3 className="text-xl font-bold text-brand-black">{title}</h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          
          <div className="p-8">
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                {lang === 'en' 
                  ? 'Complete the sentence with the correct form of the verb.' 
                  : 'Completa la oración con la forma correcta del verbo.'}
              </p>
              
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <p className="text-lg font-medium leading-relaxed">
                  She <input type="text" className="border-b-2 border-brand-orange bg-transparent focus:outline-none px-2 w-24 text-center" /> (go) to the cinema yesterday.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-4">
              <button 
                onClick={onClose}
                className="px-6 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
              >
                {lang === 'en' ? 'Cancel' : 'Cancelar'}
              </button>
              <button className="px-6 py-2 bg-brand-blue text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-md">
                {lang === 'en' ? 'Check Answer' : 'Comprobar'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
