'use client';

import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { ExportMenu } from './ExportMenu';
import { ImportDialog } from './ImportDialog';
import { TaskModal } from './TaskModal';
import { useTaskStore } from '@/hooks/useTasks';
import { APP_TITLE } from '@/lib/constants';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function TopBar() {
  const [showImport, setShowImport] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const resetToDefaults = useTaskStore((s) => s.resetToDefaults);
  const pathname = usePathname();

  const handleReset = () => {
    if (confirm('Reset all tasks to default data? This will remove any changes.')) {
      resetToDefaults();
      toast.success('Data reset to defaults');
    }
  };

  return (
    <>
      <header className="flex flex-wrap items-center justify-between border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-bold whitespace-nowrap">{APP_TITLE}</h1>
          <nav className="hidden sm:flex items-center gap-2">
            <Link
              href="/"
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                pathname === '/'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/edit"
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                pathname === '/edit'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Editor
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddTask(true)}
            className="flex items-center gap-1 rounded-md bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
            </svg>
            Add Task
          </button>
          <button
            onClick={() => setShowImport(true)}
            className="flex items-center gap-1 rounded-md border border-gray-300 px-3 py-2 text-sm hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
            Import
          </button>
          <ExportMenu />
          <button
            onClick={handleReset}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 transition-colors"
            title="Reset to default data"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182"
              />
            </svg>
          </button>
          <ThemeToggle />
        </div>
      </header>

      {showImport && <ImportDialog onClose={() => setShowImport(false)} />}
      {showAddTask && <TaskModal mode="add" onClose={() => setShowAddTask(false)} />}
    </>
  );
}
