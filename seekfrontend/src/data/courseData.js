import extractedContent from './extracted_content.json';
import { spUnit1MiniQuiz1, spUnit1MiniQuiz2, spUnit1MiniQuiz3, spUnit1GrandQuiz } from './quizData';

const generateUnits = (subjectName) => {
  return Array.from({ length: 5 }, (_, uIdx) => {
    const unitId = `u${uIdx + 1}`;
    const unitData = subjectName === 'Scientific Programming (SP)' ? extractedContent[unitId] : null;

    const allTopics = unitData && unitData.topics ? unitData.topics : Array.from({ length: 7 }, (_, i) => ({
      id: `t${i + 1}`, title: `Module ${i + 1}`, content: 'Content coming soon'
    }));

    const isSPUnit1 = subjectName === 'Scientific Programming (SP)' && uIdx === 0;
    
    const quizzes = [
      isSPUnit1 ? spUnit1MiniQuiz1 : [{ q: `Sample Q1`, options: ['A', 'B', 'C', 'D'], answer: 0 }],
      isSPUnit1 ? spUnit1MiniQuiz2 : [{ q: `Sample Q2`, options: ['A', 'B', 'C', 'D'], answer: 0 }],
      isSPUnit1 ? spUnit1MiniQuiz3 : [{ q: `Sample Q3`, options: ['A', 'B', 'C', 'D'], answer: 0 }]
    ];
    
    const grandQuizQuestions = isSPUnit1 ? spUnit1GrandQuiz : [
      { q: `Grand Quiz Sample`, options: ['A', 'B', 'C', 'D'], answer: 0 }
    ];

    const items = [];
    let quizIdx = 0;

    for (let i = 0; i < allTopics.length; i++) {
      items.push({
        type: 'topic',
        id: `${unitId}-${allTopics[i].id}`,
        title: allTopics[i].title,
        content: allTopics[i].content
      });

      // After every 2 topics, push a mini quiz
      if ((i + 1) % 2 === 0 && quizzes[quizIdx]) {
        items.push({
          type: 'quiz',
          quizType: 'mini',
          id: `${unitId}-q${quizIdx + 1}`,
          title: `Mini Quiz ${quizIdx + 1} (Topics ${i} & ${i + 1})`,
          questions: quizzes[quizIdx]
        });
        quizIdx++;
      }
    }

    // After all topics, push the grand quiz
    items.push({
      type: 'quiz',
      quizType: 'grand',
      id: `${unitId}-gq`,
      title: `Grand Test: Unit ${uIdx + 1}`,
      questions: grandQuizQuestions
    });

    return {
      id: unitId,
      title: `Unit ${uIdx + 1}`,
      realTitle: unitData ? unitData.unitTitle : `${subjectName} Fundamentals`,
      items: items
    };
  });
};

export const branches = {
  'cse': {
    id: 'cse',
    title: 'CSE',
    subjects: [
      { id: 'sp', title: 'Scientific Programming (SP)', units: generateUnits('Scientific Programming (SP)') },
      { id: 'maths', title: 'Maths', units: generateUnits('Maths') },
      { id: 'ep', title: 'EP', units: generateUnits('EP') },
      { id: 'bee', title: 'BEE', units: generateUnits('BEE') },
      { id: 'ic', title: 'IC', units: generateUnits('IC') }
    ]
  },
  'cse-aiml': {
    id: 'cse-aiml',
    title: 'CSE (AI & ML)',
    subjects: [
      { id: 'sp', title: 'Scientific Programming (SP)', units: generateUnits('Scientific Programming (SP)') },
      { id: 'maths', title: 'Maths', units: generateUnits('Maths') },
      { id: 'english', title: 'English', units: generateUnits('English') },
      { id: 'eitk', title: 'EITK', units: generateUnits('EITK') },
      { id: 'es', title: 'ES', units: generateUnits('ES') },
      { id: 'chemistry', title: 'Chemistry', units: generateUnits('Chemistry') }
    ]
  }
};
