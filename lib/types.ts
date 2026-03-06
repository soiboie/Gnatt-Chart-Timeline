export interface Task {
  id: string;
  name: string;
  department: string;
  startDate: string; // ISO 8601 "YYYY-MM-DD"
  endDate: string; // ISO 8601 "YYYY-MM-DD"
  countdownFromExcel: string;
  countdownFromToday: string;
}

export interface TaskFormData {
  name: string;
  department: string;
  startDate: string;
  endDate: string;
  countdownFromExcel: string;
}

export interface Department {
  name: string;
  color: string;
}

export type ViewMode = 'Day' | 'Week' | 'Month';
