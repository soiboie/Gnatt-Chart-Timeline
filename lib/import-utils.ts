import Papa from 'papaparse';
import { Task } from './types';
import { generateTaskId } from './tasks';

export function parseCSV(csvString: string): Promise<Task[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(csvString, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const tasks: Task[] = (results.data as Record<string, string>[])
            .map((row) => ({
              id: generateTaskId(),
              name: row['Task'] || row['name'] || row['Name'] || '',
              department: row['Department'] || row['department'] || 'Unknown',
              startDate: normalizeDate(row['Start'] || row['startDate'] || row['Start Date'] || ''),
              endDate: normalizeDate(row['End'] || row['endDate'] || row['End Date'] || ''),
              countdownFromExcel:
                row['Countdown (from Excel)'] || row['countdownFromExcel'] || '',
              countdownFromToday: '',
            }))
            .filter((t) => t.name && t.startDate && t.endDate);
          resolve(tasks);
        } catch {
          reject(new Error('Failed to parse CSV data'));
        }
      },
      error: (err: Error) => reject(err),
    });
  });
}

export function parseJSON(jsonString: string): Task[] {
  const data = JSON.parse(jsonString);
  const arr: Record<string, string>[] = Array.isArray(data) ? data : data.tasks || [];
  return arr
    .map((row) => ({
      id: row.id || generateTaskId(),
      name: row.name || row.Task || '',
      department: row.department || row.Department || 'Unknown',
      startDate: normalizeDate(row.startDate || row.Start || ''),
      endDate: normalizeDate(row.endDate || row.End || ''),
      countdownFromExcel: row.countdownFromExcel || row['Countdown (from Excel)'] || '',
      countdownFromToday: '',
    }))
    .filter((t) => t.name && t.startDate && t.endDate);
}

function normalizeDate(dateStr: string): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '';
  return d.toISOString().split('T')[0];
}
