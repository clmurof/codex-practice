export function getISOWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return {
    year: d.getUTCFullYear(),
    week: Math.ceil((((d - yearStart) / 86400000) + 1) / 7),
  };
}

export function getCurrentWeekKey(date = new Date()) {
  const { year, week } = getISOWeekNumber(date);
  return `${year}-W${String(week).padStart(2, '0')}`;
}

export function getCurrentMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function formatWeekKey(weekKey) {
  const [year, w] = weekKey.split('-W');
  return `${year}年 第${parseInt(w)}週`;
}

export function formatMonthKey(monthKey) {
  const [year, month] = monthKey.split('-');
  return `${year}年${parseInt(month)}月`;
}

export function formatPeriod(type, period) {
  return type === 'monthly' ? formatMonthKey(period) : formatWeekKey(period);
}

export function generateId() {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function isBackupNeeded(lastExportAt) {
  if (!lastExportAt) return true;
  const diff = Date.now() - new Date(lastExportAt).getTime();
  return diff > 7 * 24 * 60 * 60 * 1000;
}

export function getMonthOptions(count = 6) {
  const options = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    options.push(getCurrentMonthKey(d));
  }
  return options;
}

export function getWeekOptions(count = 8) {
  const options = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i * 7);
    const key = getCurrentWeekKey(d);
    if (!options.includes(key)) options.push(key);
  }
  return options;
}
