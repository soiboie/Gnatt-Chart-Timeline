'use client';

import { useState, useMemo } from 'react';
import { useTaskStore } from '@/hooks/useTasks';
import { useFilterSort } from '@/hooks/useFilterSort';
import { TaskModal } from './TaskModal';
import { Task } from '@/lib/types';
import { isOverdue, groupTasksByDepartment } from '@/lib/tasks';
import { DEPARTMENT_COLORS } from '@/lib/constants';

interface TaskTableProps {
  departmentFilter?: string;
}

export function TaskTable({ departmentFilter = 'all' }: TaskTableProps) {
  const tasks = useTaskStore((s) => s.tasks);
  const isHydrated = useTaskStore((s) => s.isHydrated);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    if (departmentFilter === 'all') return tasks;
    return tasks.filter((t) => t.department === departmentFilter);
  }, [tasks, departmentFilter]);

  const { filtered, sortField, sortDirection, toggleSort } = useFilterSort(filteredTasks);

  const grouped = useMemo(() => groupTasksByDepartment(filtered), [filtered]);

  if (!isHydrated) {
    return (
      <div className="animate-pulse space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-10 rounded bg-gray-200 dark:bg-gray-700" />
        ))}
      </div>
    );
  }

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return <span className="ml-1 text-gray-400">&#8597;</span>;
    return <span className="ml-1">{sortDirection === 'asc' ? '&#8593;' : '&#8595;'}</span>;
  };

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([dept, deptTasks]) => (
        <div key={dept}>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: DEPARTMENT_COLORS[dept] || '#6B7280' }}
            />
            <h3 className="text-sm font-semibold uppercase tracking-wider">{dept} Department</h3>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({deptTasks.length} tasks)
            </span>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="w-full text-sm" role="table">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800 text-left">
                  <th className="px-3 py-2 font-medium w-10">#</th>
                  <th
                    className="px-3 py-2 font-medium cursor-pointer select-none hover:text-blue-600"
                    onClick={() => toggleSort('name')}
                    aria-sort={
                      sortField === 'name'
                        ? sortDirection === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none'
                    }
                  >
                    Task <SortIcon field="name" />
                  </th>
                  <th className="px-3 py-2 font-medium">Dept</th>
                  <th
                    className="px-3 py-2 font-medium cursor-pointer select-none hover:text-blue-600"
                    onClick={() => toggleSort('startDate')}
                    aria-sort={
                      sortField === 'startDate'
                        ? sortDirection === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none'
                    }
                  >
                    Start <SortIcon field="startDate" />
                  </th>
                  <th
                    className="px-3 py-2 font-medium cursor-pointer select-none hover:text-blue-600"
                    onClick={() => toggleSort('endDate')}
                    aria-sort={
                      sortField === 'endDate'
                        ? sortDirection === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none'
                    }
                  >
                    End <SortIcon field="endDate" />
                  </th>
                  <th className="px-3 py-2 font-medium">Countdown (Excel)</th>
                  <th className="px-3 py-2 font-medium">Countdown (Today)</th>
                  <th className="px-3 py-2 font-medium w-20">Actions</th>
                </tr>
              </thead>
              <tbody>
                {deptTasks.map((task, idx) => {
                  const overdue = isOverdue(task.endDate);
                  return (
                    <tr
                      key={task.id}
                      className={`border-t border-gray-100 dark:border-gray-700 transition-colors ${
                        overdue
                          ? 'bg-red-50 dark:bg-red-900/20'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <td className="px-3 py-2 text-gray-500">{idx + 1}</td>
                      <td
                        className={`px-3 py-2 font-medium ${overdue ? 'text-red-700 dark:text-red-400' : ''}`}
                      >
                        {task.name}
                      </td>
                      <td className="px-3 py-2">{task.department}</td>
                      <td className="px-3 py-2 whitespace-nowrap">{task.startDate}</td>
                      <td className="px-3 py-2 whitespace-nowrap">{task.endDate}</td>
                      <td className="px-3 py-2">{task.countdownFromExcel}</td>
                      <td className="px-3 py-2">
                        <span
                          className={
                            task.countdownFromToday === 'Completed'
                              ? 'text-green-600 dark:text-green-400 font-medium'
                              : task.countdownFromToday === 'Today'
                                ? 'text-orange-600 dark:text-orange-400 font-medium'
                                : ''
                          }
                        >
                          {task.countdownFromToday}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <button
                          onClick={() => setEditingTask(task)}
                          className="rounded p-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                          aria-label={`Edit ${task.name}`}
                          title="Edit task"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-4 w-4"
                          >
                            <path d="M2.695 14.763l-1.262 3.154a.5.5 0 00.65.65l3.155-1.262a4 4 0 001.343-.885L17.5 5.5a2.121 2.121 0 00-3-3L3.58 13.42a4 4 0 00-.885 1.343z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No tasks found. Add a task to get started.
        </div>
      )}

      {editingTask && (
        <TaskModal mode="edit" task={editingTask} onClose={() => setEditingTask(null)} />
      )}
    </div>
  );
}
