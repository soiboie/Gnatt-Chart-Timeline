'use client';

import { useTaskStore } from '@/hooks/useTasks';
import { DEPARTMENTS, DEPARTMENT_COLORS } from '@/lib/constants';
import { groupTasksByDepartment } from '@/lib/tasks';
import { useMemo } from 'react';

interface SidebarProps {
  selectedDepartment: string;
  onSelectDepartment: (dept: string) => void;
}

export function Sidebar({ selectedDepartment, onSelectDepartment }: SidebarProps) {
  const tasks = useTaskStore((s) => s.tasks);

  const grouped = useMemo(() => groupTasksByDepartment(tasks), [tasks]);

  const departments = useMemo(() => {
    const known = DEPARTMENTS.map((d) => d.name);
    const extra = Object.keys(grouped).filter((d) => !known.includes(d));
    return [...known, ...extra];
  }, [grouped]);

  return (
    <aside className="hidden md:flex w-48 flex-col border-r border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-850 shrink-0">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Departments
      </h2>
      <nav className="space-y-1">
        <button
          onClick={() => onSelectDepartment('all')}
          className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
            selectedDepartment === 'all'
              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
              : 'hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          All Departments
          <span className="ml-auto float-right text-xs text-gray-500 dark:text-gray-400">
            {tasks.length}
          </span>
        </button>

        {departments.map((dept) => (
          <button
            key={dept}
            onClick={() => onSelectDepartment(dept)}
            className={`w-full flex items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors ${
              selectedDepartment === dept
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                : 'hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <span
              className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: DEPARTMENT_COLORS[dept] || '#6B7280' }}
            />
            <span className="flex-1">{dept}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {grouped[dept]?.length || 0}
            </span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
