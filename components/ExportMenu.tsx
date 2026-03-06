'use client';

import { useState } from 'react';
import { useTaskStore } from '@/hooks/useTasks';
import { exportToPNG, exportToSVG, exportTasksToJSON } from '@/lib/export-utils';
import toast from 'react-hot-toast';

export function ExportMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const tasks = useTaskStore((s) => s.tasks);

  const handleExport = async (type: 'png' | 'svg' | 'json') => {
    try {
      if (type === 'png') {
        await exportToPNG('gantt-container', 'paradox-gantt');
        toast.success('PNG exported');
      } else if (type === 'svg') {
        exportToSVG('gantt-container', 'paradox-gantt');
        toast.success('SVG exported');
      } else {
        exportTasksToJSON(tasks, 'paradox-tasks');
        toast.success('JSON exported');
      }
    } catch (err) {
      toast.error(`Export failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 rounded-md border border-gray-300 px-3 py-2 text-sm hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 transition-colors"
        aria-haspopup="true"
        aria-expanded={isOpen}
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
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
          />
        </svg>
        Export
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 z-20 mt-1 w-40 rounded-md border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-600 dark:bg-gray-800">
            <button
              onClick={() => handleExport('png')}
              className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Export as PNG
            </button>
            <button
              onClick={() => handleExport('svg')}
              className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Export as SVG
            </button>
            <button
              onClick={() => handleExport('json')}
              className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Export as JSON
            </button>
          </div>
        </>
      )}
    </div>
  );
}
