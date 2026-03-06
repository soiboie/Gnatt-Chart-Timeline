'use client';

import { useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { Sidebar } from '@/components/Sidebar';
import { TaskTable } from '@/components/TaskTable';
import { GanttChart } from '@/components/GanttChart';

export default function HomePage() {
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  return (
    <div className="flex h-screen flex-col">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          selectedDepartment={selectedDepartment}
          onSelectDepartment={setSelectedDepartment}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-8">
          <section aria-label="Task Tables">
            <TaskTable departmentFilter={selectedDepartment} />
          </section>
          <section aria-label="Gantt Chart">
            <GanttChart />
          </section>
        </main>
      </div>
    </div>
  );
}
