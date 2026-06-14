import { createContext, useContext, useState, useCallback } from 'react';
import {
  loadGoals, saveGoals,
  loadReviews, saveReviews,
  loadSettings, saveSettings,
} from '../utils/storage';
import { generateId } from '../utils/dateUtils';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [goals, setGoals] = useState(() => loadGoals());
  const [reviews, setReviews] = useState(() => loadReviews());
  const [settings, setSettings] = useState(() => loadSettings());

  const updateGoals = useCallback((updater) => {
    setGoals((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveGoals(next);
      return next;
    });
  }, []);

  const updateReviews = useCallback((updater) => {
    setReviews((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveReviews(next);
      return next;
    });
  }, []);

  const updateSettings = useCallback((patch) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  const addGoal = useCallback((data) => {
    const goal = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    updateGoals((prev) => [goal, ...prev]);
    return goal;
  }, [updateGoals]);

  const updateGoal = useCallback((id, patch) => {
    updateGoals((prev) =>
      prev.map((g) => g.id === id ? { ...g, ...patch, updatedAt: new Date().toISOString() } : g)
    );
  }, [updateGoals]);

  const deleteGoal = useCallback((id) => {
    updateGoals((prev) => prev.filter((g) => g.id !== id && g.parentId !== id));
  }, [updateGoals]);

  const upsertReview = useCallback((data) => {
    setReviews((prev) => {
      const existing = prev.find((r) => r.week === data.week);
      let next;
      if (existing) {
        next = prev.map((r) =>
          r.week === data.week
            ? { ...r, ...data, updatedAt: new Date().toISOString() }
            : r
        );
      } else {
        next = [
          { ...data, id: generateId(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
          ...prev,
        ];
      }
      saveReviews(next);
      return next;
    });
  }, []);

  const importData = useCallback((data) => {
    const importedGoals = data.goals || [];
    const importedReviews = data.reviews || [];
    const importedSettings = data.settings || { lastExportAt: null };
    saveGoals(importedGoals);
    saveReviews(importedReviews);
    saveSettings(importedSettings);
    setGoals(importedGoals);
    setReviews(importedReviews);
    setSettings(importedSettings);
  }, []);

  return (
    <AppContext.Provider value={{
      goals,
      reviews,
      settings,
      addGoal,
      updateGoal,
      deleteGoal,
      upsertReview,
      updateSettings,
      importData,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
