'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { parseISO, isBefore } from 'date-fns';
import { Task } from '@/lib/types';
import { useTaskStore } from '@/hooks/useTasks';
import toast from 'react-hot-toast';

const taskSchema = z
  .object({
    name: z.string().min(1, 'Task name is required').max(200),
    department: z.string().min(1, 'Department is required'),
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
    endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
    countdownFromExcel: z.string(),
  })
  .refine((data) => !isBefore(parseISO(data.endDate), parseISO(data.startDate)), {
    message: 'End date must be on or after start date',
    path: ['endDate'],
  });

type TaskFormValues = z.infer<typeof taskSchema>;

interface TaskModalProps {
  mode: 'add' | 'edit';
  task?: Task;
  onClose: () => void;
}

export function TaskModal({ mode, task, onClose }: TaskModalProps) {
  const { addTask, updateTask, deleteTask } = useTaskStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues:
      mode === 'edit' && task
        ? {
            name: task.name,
            department: task.department,
            startDate: task.startDate,
            endDate: task.endDate,
            countdownFromExcel: task.countdownFromExcel,
          }
        : {
            name: '',
            department: '',
            startDate: '',
            endDate: '',
            countdownFromExcel: '',
          },
  });

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const onSubmit = (data: TaskFormValues) => {
    if (mode === 'edit' && task) {
      updateTask(task.id, {
        name: data.name,
        department: data.department,
        startDate: data.startDate,
        endDate: data.endDate,
        countdownFromExcel: data.countdownFromExcel || '',
      });
      toast.success('Task updated');
    } else {
      addTask({
        name: data.name,
        department: data.department,
        startDate: data.startDate,
        endDate: data.endDate,
        countdownFromExcel: data.countdownFromExcel || '',
      });
      toast.success('Task added');
    }
    onClose();
  };

  const handleDelete = () => {
    if (task && confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      toast.success('Task deleted');
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-gray-800 mx-4">
        <h2 id="modal-title" className="mb-4 text-lg font-semibold">
          {mode === 'add' ? 'Add Task' : 'Edit Task'}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Task Name
            </label>
            <input
              id="name"
              type="text"
              {...register('name')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="department" className="block text-sm font-medium mb-1">
              Department
            </label>
            <input
              id="department"
              type="text"
              {...register('department')}
              placeholder="e.g., FR, Finance"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.department && (
              <p className="mt-1 text-xs text-red-500">{errors.department.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium mb-1">
                Start Date
              </label>
              <input
                id="startDate"
                type="date"
                {...register('startDate')}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.startDate && (
                <p className="mt-1 text-xs text-red-500">{errors.startDate.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium mb-1">
                End Date
              </label>
              <input
                id="endDate"
                type="date"
                {...register('endDate')}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.endDate && (
                <p className="mt-1 text-xs text-red-500">{errors.endDate.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="countdownFromExcel" className="block text-sm font-medium mb-1">
              Countdown (from Excel)
            </label>
            <input
              id="countdownFromExcel"
              type="text"
              {...register('countdownFromExcel')}
              placeholder="e.g., 50 days"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <div>
              {mode === 'edit' && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="rounded-md bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 transition-colors"
              >
                {mode === 'add' ? 'Add Task' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
