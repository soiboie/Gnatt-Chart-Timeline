import { Task } from './types';
import { DEPARTMENT_COLORS } from './constants';
import { parseISO } from 'date-fns';

export interface GanttRow {
  id: string;
  label: string;
  department: string;
  start: Date;
  end: Date;
  color: string;
  isMilestone: boolean;
  isHeader: boolean;
}

export function buildGanttRows(tasks: Task[]): GanttRow[] {
  const grouped: Record<string, Task[]> = {};
  for (const task of tasks) {
    if (!grouped[task.department]) {
      grouped[task.department] = [];
    }
    grouped[task.department].push(task);
  }

  const rows: GanttRow[] = [];
  for (const [dept, deptTasks] of Object.entries(grouped)) {
    rows.push({
      id: `header-${dept}`,
      label: dept,
      department: dept,
      start: new Date(),
      end: new Date(),
      color: DEPARTMENT_COLORS[dept] || '#6B7280',
      isMilestone: false,
      isHeader: true,
    });

    for (const task of deptTasks) {
      const start = parseISO(task.startDate);
      const end = parseISO(task.endDate);
      const isMilestone = task.startDate === task.endDate;

      rows.push({
        id: task.id,
        label: task.name,
        department: task.department,
        start,
        end: isMilestone ? new Date(end.getTime() + 86400000) : end,
        color: DEPARTMENT_COLORS[task.department] || '#6B7280',
        isMilestone,
        isHeader: false,
      });
    }
  }

  return rows;
}

export function getTimeRange(tasks: Task[]): { minDate: Date; maxDate: Date } {
  if (tasks.length === 0) {
    const now = new Date();
    return { minDate: now, maxDate: new Date(now.getTime() + 30 * 86400000) };
  }

  let minDate = parseISO(tasks[0].startDate);
  let maxDate = parseISO(tasks[0].endDate);

  for (const task of tasks) {
    const start = parseISO(task.startDate);
    const end = parseISO(task.endDate);
    if (start < minDate) minDate = start;
    if (end > maxDate) maxDate = end;
  }

  // Add padding
  minDate = new Date(minDate.getTime() - 7 * 86400000);
  maxDate = new Date(maxDate.getTime() + 7 * 86400000);

  return { minDate, maxDate };
}

export function getDepartmentColor(department: string): string {
  return DEPARTMENT_COLORS[department] || '#6B7280';
}
