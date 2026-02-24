import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { Resource } from '@/data/resources';
import { cn } from '@/lib/utils';

interface ExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  resource: Resource | null;
  lang: 'en' | 'es';
}

export default function ExerciseModal({ isOpen, onClose, resource, lang }: ExerciseModalProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [showExplanation, setShowExplanation] = useState(false);

  // Reset state when resource changes or modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentExerciseIndex(0);
      setUserAnswer('');
      setFeedback('idle');
      setShowExplanation(false);
    }
  }, [isOpen, resource]);

  if (!isOpen || !resource || !resource.exercises) return null;

  const exercises = resource.exercises;
  const currentExercise = exercises[currentExerciseIndex];
  const isLastExercise = currentExerciseIndex === exercises.length - 1;

  const checkAnswer = () => {
    if (!userAnswer.trim()) return;

    const isCorrect = userAnswer.toLowerCase().trim() === currentExercise.correctAnswer.toLowerCase().trim();
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setShowExplanation(true);
  };

  const nextExercise = () => {
    if (isLastExercise) {
      onClose();
    } else {
      setCurrentExerciseIndex(prev => prev + 1);
      setUserAnswer('');
      setFeedback('idle');
      setShowExplanation(false);
    }
  };

  const handleOptionSelect = (option: string) => {
    if (feedback !== 'idle') return; // Prevent changing answer after check
    setUserAnswer(option);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
            <div>
              <h3 className="text-xl font-bold text-brand-black">{resource.title[lang]}</h3>
              <p className="text-sm text-gray-500">
                {lang === 'en' ? 'Exercise' : 'Ejercicio'} {currentExerciseIndex + 1} / {exercises.length}
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          
          {/* Content */}
          <div className="p-8 flex-grow">
            <div className="mb-8">
              <p className="text-gray-600 mb-6 text-lg font-medium">
                {currentExercise.question[lang]}
              </p>
              
              {currentExercise.type === 'fill-in-the-blank' && (
                <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 flex flex-col items-center justify-center gap-4">
                   <input 
                     type="text" 
                     value={userAnswer}
                     onChange={(e) => setUserAnswer(e.target.value)}
                     disabled={feedback !== 'idle'}
                     placeholder={currentExercise.placeholder || 'Type answer...'}
                     className={cn(
                       "border-b-2 bg-transparent focus:outline-none px-4 py-2 text-xl text-center w-full max-w-xs transition-colors",
                       feedback === 'idle' ? "border-brand-orange focus:border-brand-blue" : "",
                       feedback === 'correct' ? "border-brand-green text-brand-green font-bold" : "",
                       feedback === 'incorrect' ? "border-red-500 text-red-500" : ""
                     )}
                   />
                   <p className="text-xs text-gray-400">
                     {lang === 'en' ? 'Type your answer above' : 'Escribe tu respuesta arriba'}
                   </p>
                </div>
              )}

              {currentExercise.type === 'multiple-choice' && currentExercise.options && (
                <div className="grid grid-cols-1 gap-3">
                  {currentExercise.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(option)}
                      disabled={feedback !== 'idle'}
                      className={cn(
                        "p-4 rounded-xl border-2 text-left transition-all font-medium",
                        userAnswer === option && feedback === 'idle' 
                          ? "border-brand-blue bg-brand-blue/5 text-brand-blue" 
                          : "border-gray-100 hover:border-brand-blue/30 bg-white",
                        feedback === 'correct' && option === currentExercise.correctAnswer
                          ? "border-brand-green bg-brand-green/10 text-brand-green"
                          : "",
                        feedback === 'incorrect' && option === userAnswer
                          ? "border-red-500 bg-red-50 text-red-500"
                          : "",
                         feedback === 'incorrect' && option === currentExercise.correctAnswer
                          ? "border-brand-green bg-brand-green/10 text-brand-green" // Show correct answer if wrong
                          : ""
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Feedback Section */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "p-4 rounded-xl mb-6 flex items-start gap-3",
                    feedback === 'correct' ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
                  )}
                >
                  {feedback === 'correct' ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold mb-1">
                      {feedback === 'correct' 
                        ? (lang === 'en' ? 'Correct!' : '¡Correcto!') 
                        : (lang === 'en' ? 'Incorrect' : 'Incorrecto')}
                    </p>
                    <p className="text-sm opacity-90">
                      {currentExercise.explanation[lang]}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions */}
            <div className="flex justify-end gap-4 mt-auto">
              {feedback === 'idle' ? (
                <>
                  <button 
                    onClick={onClose}
                    className="px-6 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {lang === 'en' ? 'Cancel' : 'Cancelar'}
                  </button>
                  <button 
                    onClick={checkAnswer}
                    disabled={!userAnswer}
                    className="px-6 py-3 bg-brand-blue text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {lang === 'en' ? 'Check Answer' : 'Comprobar'}
                  </button>
                </>
              ) : (
                <button 
                  onClick={nextExercise}
                  className="px-6 py-3 bg-brand-black text-white font-bold rounded-lg hover:bg-gray-800 transition-colors shadow-md flex items-center gap-2"
                >
                  {isLastExercise 
                    ? (lang === 'en' ? 'Finish' : 'Terminar') 
                    : (lang === 'en' ? 'Next Exercise' : 'Siguiente Ejercicio')
                  }
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
