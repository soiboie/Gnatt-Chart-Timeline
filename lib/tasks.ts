import { Task } from './types';
import { parseISO, differenceInCalendarDays, startOfDay, format } from 'date-fns';

export function calculateCountdownFromToday(endDate: string): string {
  const today = startOfDay(new Date());
  const end = startOfDay(parseISO(endDate));
  const diff = differenceInCalendarDays(end, today);

  if (diff < 0) return 'Completed';
  if (diff === 0) return 'Today';
  return `${diff} days`;
}

export function isOverdue(endDate: string): boolean {
  const today = startOfDay(new Date());
  const end = startOfDay(parseISO(endDate));
  return end < today;
}

export function isCompleted(endDate: string): boolean {
  return isOverdue(endDate);
}

export function groupTasksByDepartment(tasks: Task[]): Record<string, Task[]> {
  return tasks.reduce(
    (acc, task) => {
      if (!acc[task.department]) {
        acc[task.department] = [];
      }
      acc[task.department].push(task);
      return acc;
    },
    {} as Record<string, Task[]>
  );
}

export function generateMermaidCode(tasks: Task[], title: string): string {
  const grouped = groupTasksByDepartment(tasks);
  let code = `gantt\ntitle ${title}\ndateFormat  YYYY-MM-DD\naxisFormat  %d-%b\n`;

  for (const [dept, deptTasks] of Object.entries(grouped)) {
    code += `section ${dept}\n`;
    for (const task of deptTasks) {
      code += `${task.name} : ${task.startDate}, ${task.endDate}\n`;
    }
  }

  return code;
}

export function hydrateTasks(tasks: Task[]): Task[] {
  return tasks.map((task) => ({
    ...task,
    countdownFromToday: calculateCountdownFromToday(task.endDate),
  }));
}

export function generateTaskId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), 'dd-MMM-yyyy');
}
