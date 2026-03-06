'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Task } from '@/lib/types';
import { DEFAULT_TASKS } from '@/lib/constants';
import { hydrateTasks, generateTaskId } from '@/lib/tasks';

interface TaskStore {
  tasks: Task[];
  isHydrated: boolean;

  addTask: (task: Omit<Task, 'id' | 'countdownFromToday'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  importTasks: (tasks: Task[], mode: 'replace' | 'merge') => void;
  resetToDefaults: () => void;
  setHydrated: (state: boolean) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: hydrateTasks(DEFAULT_TASKS),
      isHydrated: false,

      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: generateTaskId(),
          countdownFromToday: '',
        };
        set((state) => ({
          tasks: hydrateTasks([...state.tasks, newTask]),
        }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: hydrateTasks(
            state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t))
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        }));
      },

      importTasks: (newTasks, mode) => {
        set((state) => ({
          tasks: hydrateTasks(mode === 'replace' ? newTasks : [...state.tasks, ...newTasks]),
        }));
      },

      resetToDefaults: () => {
        set({ tasks: hydrateTasks(DEFAULT_TASKS) });
      },

      setHydrated: (isHydrated) => set({ isHydrated }),
    }),
    {
      name: 'paradox-gantt-tasks',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.tasks = hydrateTasks(state.tasks);
          state.setHydrated(true);
        }
      },
    }
  )
);
