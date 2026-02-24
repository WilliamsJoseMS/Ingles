export type ExerciseType = 'fill-in-the-blank' | 'multiple-choice';

export interface Exercise {
  id: string;
  question: { en: string; es: string };
  type: ExerciseType;
  options?: string[];
  correctAnswer: string;
  placeholder?: string;
  explanation: { en: string; es: string };
}

export interface Resource {
  id: string;
  title: { en: string; es: string };
  type: 'Grammar' | 'Writing' | 'Listening' | 'Pronunciation';
  level: string;
  access: 'Free' | 'Premium';
  description: { en: string; es: string };
  exercises?: Exercise[];
}

export const resources: Resource[] = [
  {
    id: '1',
    title: {
      en: 'Present Simple vs Continuous',
      es: 'Presente Simple vs Continuo'
    },
    type: 'Grammar',
    level: 'A1',
    access: 'Free',
    description: {
      en: 'Interactive exercise to master the basics.',
      es: 'Ejercicio interactivo para dominar lo básico.'
    },
    exercises: [
      {
        id: 'ex1',
        type: 'fill-in-the-blank',
        question: {
          en: 'She _____ (go) to the cinema every weekend.',
          es: 'Ella _____ (ir) al cine cada fin de semana.'
        },
        correctAnswer: 'goes',
        placeholder: 'go',
        explanation: {
          en: 'We use Present Simple for habits. "She" requires the -es ending.',
          es: 'Usamos Presente Simple para hábitos. "She" requiere la terminación -es.'
        }
      },
      {
        id: 'ex2',
        type: 'fill-in-the-blank',
        question: {
          en: 'Look! It _____ (rain) right now.',
          es: '¡Mira! _____ (llover) ahora mismo.'
        },
        correctAnswer: 'is raining',
        placeholder: 'rain',
        explanation: {
          en: 'We use Present Continuous for actions happening now.',
          es: 'Usamos Presente Continuo para acciones que ocurren ahora.'
        }
      },
      {
        id: 'ex3',
        type: 'multiple-choice',
        question: {
          en: 'They _____ usually _____ meat.',
          es: 'Ellos _____ usualmente _____ carne.'
        },
        options: ['do not / eat', 'are not / eating', 'does not / eat'],
        correctAnswer: 'do not / eat',
        explanation: {
          en: 'Adverbs of frequency like "usually" go with Present Simple.',
          es: 'Adverbios de frecuencia como "usually" van con Presente Simple.'
        }
      }
    ]
  },
  {
    id: '2',
    title: {
      en: 'Prepositions of Time (IN, ON, AT)',
      es: 'Preposiciones de Tiempo (IN, ON, AT)'
    },
    type: 'Grammar',
    level: 'A2',
    access: 'Free',
    description: {
      en: 'Master when to use in, on, and at.',
      es: 'Domina cuándo usar in, on y at.'
    },
    exercises: [
      {
        id: 'ex1',
        type: 'multiple-choice',
        question: {
          en: 'I have a meeting _____ 9:00 AM.',
          es: 'Tengo una reunión _____ las 9:00 AM.'
        },
        options: ['in', 'on', 'at'],
        correctAnswer: 'at',
        explanation: {
          en: 'We use "at" for specific times.',
          es: 'Usamos "at" para horas específicas.'
        }
      },
      {
        id: 'ex2',
        type: 'multiple-choice',
        question: {
          en: 'My birthday is _____ May.',
          es: 'Mi cumpleaños es _____ mayo.'
        },
        options: ['in', 'on', 'at'],
        correctAnswer: 'in',
        explanation: {
          en: 'We use "in" for months.',
          es: 'Usamos "in" para meses.'
        }
      },
      {
        id: 'ex3',
        type: 'multiple-choice',
        question: {
          en: 'See you _____ Monday!',
          es: '¡Nos vemos _____ el lunes!'
        },
        options: ['in', 'on', 'at'],
        correctAnswer: 'on',
        explanation: {
          en: 'We use "on" for days of the week.',
          es: 'Usamos "on" para días de la semana.'
        }
      }
    ]
  },
  {
    id: '3',
    title: {
      en: 'Minimal Pairs Audio Quiz',
      es: 'Quiz de Audio de Pares Mínimos'
    },
    type: 'Listening',
    level: 'B1',
    access: 'Free',
    description: {
      en: 'Train your ear to distinguish similar sounds.',
      es: 'Entrena tu oído para distinguir sonidos similares.'
    },
    exercises: [
      {
        id: 'ex1',
        type: 'multiple-choice',
        question: {
          en: 'Which word do you hear? (Imagine audio playing "Ship")',
          es: '¿Qué palabra escuchas? (Imagina audio diciendo "Ship")'
        },
        options: ['Sheep', 'Ship'],
        correctAnswer: 'Ship',
        explanation: {
          en: 'Short /ɪ/ sound vs Long /i:/ sound.',
          es: 'Sonido corto /ɪ/ vs Sonido largo /i:/.'
        }
      }
    ]
  },
  {
    id: '4',
    title: {
      en: 'Business Email Templates',
      es: 'Plantillas de Email de Negocios'
    },
    type: 'Writing',
    level: 'B2',
    access: 'Premium',
    description: {
      en: 'Downloadable PDF with 20+ templates.',
      es: 'PDF descargable con más de 20 plantillas.'
    }
  },
  {
    id: '5',
    title: {
      en: 'Past Simple: Regular vs Irregular',
      es: 'Pasado Simple: Regular vs Irregular'
    },
    type: 'Grammar',
    level: 'A2',
    access: 'Free',
    description: {
      en: 'Practice the past tense forms.',
      es: 'Practica las formas del tiempo pasado.'
    },
    exercises: [
      {
        id: 'ex1',
        type: 'fill-in-the-blank',
        question: {
          en: 'I _____ (buy) a new car last week.',
          es: 'Yo _____ (comprar) un coche nuevo la semana pasada.'
        },
        correctAnswer: 'bought',
        placeholder: 'buy',
        explanation: {
          en: '"Buy" is an irregular verb. The past form is "bought".',
          es: '"Buy" es un verbo irregular. La forma pasada es "bought".'
        }
      },
      {
        id: 'ex2',
        type: 'fill-in-the-blank',
        question: {
          en: 'She _____ (visit) her grandmother yesterday.',
          es: 'Ella _____ (visitar) a su abuela ayer.'
        },
        correctAnswer: 'visited',
        placeholder: 'visit',
        explanation: {
          en: '"Visit" is a regular verb. We add -ed.',
          es: '"Visit" es un verbo regular. Añadimos -ed.'
        }
      }
    ]
  }
];
