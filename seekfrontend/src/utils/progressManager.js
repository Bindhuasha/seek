// Utility for handling Gamification & Points system

const STORAGE_KEY = 'seekProgress';

export const getProgress = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
  return {
    points: 0,
    streak: 0,
    completedTopics: [],
    completedQuizzes: [],
    quizScores: {},
    lastLoginDate: null,
  };
};

export const saveProgress = (progress) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

export const addPoints = (amount) => {
  const progress = getProgress();
  progress.points += amount;
  saveProgress(progress);
  
  // Dispatch a custom event so UI can show toast
  window.dispatchEvent(new CustomEvent('seekPointsEarned', { detail: { amount } }));
  return progress;
};

export const markTopicComplete = (topicId) => {
  const progress = getProgress();
  if (!progress.completedTopics.includes(topicId)) {
    progress.completedTopics.push(topicId);
    saveProgress(progress);
    addPoints(20); // 20 points for topic
  }
};

export const markQuizComplete = (quizId, score, total) => {
  const progress = getProgress();
  if (!progress.quizScores) progress.quizScores = {};
  
  if (!progress.completedQuizzes.includes(quizId)) {
    progress.completedQuizzes.push(quizId);
    progress.quizScores[quizId] = { score, total };
    saveProgress(progress);
    
    // Calculate points: 50 base + 10 per correct for mini, 200 base + 50 per correct for grand
    const isGrand = quizId.includes('-gq');
    const basePoints = isGrand ? 200 : 50;
    const perCorrect = isGrand ? 50 : 10;
    const totalEarned = basePoints + (score * perCorrect);
    
    addPoints(totalEarned);
  } else {
    const prevScore = progress.quizScores[quizId]?.score || 0;
    if (score > prevScore) {
      progress.quizScores[quizId] = { score, total };
      saveProgress(progress);
    }
  }
};
