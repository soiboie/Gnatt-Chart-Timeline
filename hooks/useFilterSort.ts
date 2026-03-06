'use client';

import { useState, useMemo } from 'react';
import { Task } from '@/lib/types';
import { parseISO, compareAsc, compareDesc } from 'date-fns';

type SortField = 'startDate' | 'endDate' | 'name';
type SortDirection = 'asc' | 'desc';

export function useFilterSort(tasks: Task[]) {
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<SortField>('startDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const filtered = useMemo(() => {
    let result = [...tasks];
    if (departmentFilter !== 'all') {
      result = result.filter((t) => t.department === departmentFilter);
    }
    result.sort((a, b) => {
      if (sortField === 'name') {
        return sortDirection === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      }
      const dateA = parseISO(a[sortField]);
      const dateB = parseISO(b[sortField]);
      return sortDirection === 'asc' ? compareAsc(dateA, dateB) : compareDesc(dateA, dateB);
    });
    return result;
  }, [tasks, departmentFilter, sortField, sortDirection]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return {
    filtered,
    departmentFilter,
    setDepartmentFilter,
    sortField,
    sortDirection,
    toggleSort,
  };
}
