import { Task, Department } from './types';

export const APP_TITLE = "Paradox '26 Timeline — FR & Finance";

export const DEPARTMENTS: Department[] = [
  { name: 'FR', color: '#3B82F6' },
  { name: 'Finance', color: '#10B981' },
];

export const DEPARTMENT_COLORS: Record<string, string> = {
  FR: '#3B82F6',
  Finance: '#10B981',
};

export const DEFAULT_TASKS: Task[] = [
  {
    id: 'fr-1',
    name: 'Venue Allocation',
    department: 'FR',
    startDate: '2026-03-20',
    endDate: '2026-04-20',
    countdownFromExcel: '50 days',
    countdownFromToday: '',
  },
  {
    id: 'fr-2',
    name: 'Open Central Portal for FR Requirements',
    department: 'FR',
    startDate: '2026-04-05',
    endDate: '2026-04-30',
    countdownFromExcel: '40 days',
    countdownFromToday: '',
  },
  {
    id: 'fr-3',
    name: 'Looking for New Vendors for FR & Quotations',
    department: 'FR',
    startDate: '2026-02-01',
    endDate: '2026-04-30',
    countdownFromExcel: '40 days',
    countdownFromToday: '',
  },
  {
    id: 'fr-4',
    name: 'Approving all the FR Requirements',
    department: 'FR',
    startDate: '2026-04-25',
    endDate: '2026-05-05',
    countdownFromExcel: '35 days',
    countdownFromToday: '',
  },
  {
    id: 'fr-5',
    name: 'Finalise FR Vendor MoU for deals',
    department: 'FR',
    startDate: '2026-02-01',
    endDate: '2026-05-15',
    countdownFromExcel: '25 days',
    countdownFromToday: '',
  },
  {
    id: 'fr-6',
    name: 'Start procurement for FR Requirements',
    department: 'FR',
    startDate: '2026-04-17',
    endDate: '2026-05-31',
    countdownFromExcel: '9 days',
    countdownFromToday: '',
  },
  {
    id: 'fr-7',
    name: 'Inventory Reconciliation',
    department: 'FR',
    startDate: '2026-05-31',
    endDate: '2026-05-31',
    countdownFromExcel: '9 days',
    countdownFromToday: '',
  },
  {
    id: 'fr-8',
    name: 'Standees order',
    department: 'FR',
    startDate: '2026-05-25',
    endDate: '2026-06-08',
    countdownFromExcel: '1 days',
    countdownFromToday: '',
  },
  {
    id: 'fr-9',
    name: 'Trial runs and Venue readiness',
    department: 'FR',
    startDate: '2026-06-01',
    endDate: '2026-06-08',
    countdownFromExcel: '1 days',
    countdownFromToday: '',
  },
  {
    id: 'fin-1',
    name: 'Intra Departmental Budget Planning',
    department: 'Finance',
    startDate: '2026-02-24',
    endDate: '2026-03-02',
    countdownFromExcel: '100 days',
    countdownFromToday: '',
  },
  {
    id: 'fin-2',
    name: 'Post Paradox Bills Settlement and Prize disbursement.',
    department: 'Finance',
    startDate: '2026-06-14',
    endDate: '2026-07-08',
    countdownFromExcel: 'Post Paradox',
    countdownFromToday: '',
  },
];
