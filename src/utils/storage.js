const KEYS = {
  GOALS: 'goaltracker_goals',
  REVIEWS: 'goaltracker_reviews',
  SETTINGS: 'goaltracker_settings',
};

export function loadGoals() {
  try {
    const data = localStorage.getItem(KEYS.GOALS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveGoals(goals) {
  localStorage.setItem(KEYS.GOALS, JSON.stringify(goals));
}

export function loadReviews() {
  try {
    const data = localStorage.getItem(KEYS.REVIEWS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveReviews(reviews) {
  localStorage.setItem(KEYS.REVIEWS, JSON.stringify(reviews));
}

export function loadSettings() {
  try {
    const data = localStorage.getItem(KEYS.SETTINGS);
    return data ? JSON.parse(data) : { lastExportAt: null };
  } catch {
    return { lastExportAt: null };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
}

export function exportAllData(goals, reviews, settings) {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    goals,
    reviews,
    settings,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `goaltracker_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function readImportFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!Array.isArray(data.goals) || !Array.isArray(data.reviews)) {
          reject(new Error('不正なファイル形式です'));
          return;
        }
        resolve(data);
      } catch {
        reject(new Error('JSONの解析に失敗しました'));
      }
    };
    reader.onerror = () => reject(new Error('ファイルの読み込みに失敗しました'));
    reader.readAsText(file);
  });
}
