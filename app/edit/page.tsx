'use client';

import { useState, useMemo } from 'react';
import { TopBar } from '@/components/TopBar';
import { Sidebar } from '@/components/Sidebar';
import { TaskTable } from '@/components/TaskTable';
import { GanttChart } from '@/components/GanttChart';
import { MermaidChart } from '@/components/MermaidChart';
import { useTaskStore } from '@/hooks/useTasks';
import { generateMermaidCode } from '@/lib/tasks';
import { APP_TITLE } from '@/lib/constants';

export default function EditPage() {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [showMermaid, setShowMermaid] = useState(false);
  const tasks = useTaskStore((s) => s.tasks);
  const mermaidCode = useMemo(() => generateMermaidCode(tasks, APP_TITLE), [tasks]);

  return (
    <div className="flex h-screen flex-col">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          selectedDepartment={selectedDepartment}
          onSelectDepartment={setSelectedDepartment}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-8">
          <div>
            <h2 className="text-xl font-bold mb-4">Task Editor</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Click on any task row to edit it. Use the Add Task button in the header to create new
              tasks.
            </p>
          </div>

          <section aria-label="Task Tables">
            <TaskTable departmentFilter={selectedDepartment} />
          </section>

          <section aria-label="Gantt Chart">
            <details open>
              <summary className="cursor-pointer font-semibold text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                Gantt Chart Preview
              </summary>
              <GanttChart />
            </details>
          </section>

          <section aria-label="Mermaid View">
            <div className="mt-4">
              <button
                onClick={() => setShowMermaid(!showMermaid)}
                className="text-sm text-blue-600 hover:underline dark:text-blue-400"
              >
                {showMermaid ? 'Hide' : 'Show'} Mermaid Static View
              </button>
              {showMermaid && (
                <div className="mt-4 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                  <MermaidChart code={mermaidCode} />
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm text-gray-500 dark:text-gray-400">
                      View Mermaid Code
                    </summary>
                    <pre className="mt-2 rounded bg-gray-100 p-3 text-xs overflow-x-auto dark:bg-gray-800">
                      {mermaidCode}
                    </pre>
                  </details>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
