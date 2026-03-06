'use client';

import { useState, useRef } from 'react';
import { useTaskStore } from '@/hooks/useTasks';
import { parseCSV, parseJSON } from '@/lib/import-utils';
import toast from 'react-hot-toast';

interface ImportDialogProps {
  onClose: () => void;
}

export function ImportDialog({ onClose }: ImportDialogProps) {
  const importTasks = useTaskStore((s) => s.importTasks);
  const [mode, setMode] = useState<'replace' | 'merge'>('merge');
  const [fileName, setFileName] = useState('');
  const [previewCount, setPreviewCount] = useState(0);
  const [parsedTasks, setParsedTasks] = useState<ReturnType<typeof parseJSON> | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const text = await file.text();

    try {
      let tasks;
      if (file.name.endsWith('.csv')) {
        tasks = await parseCSV(text);
      } else if (file.name.endsWith('.json')) {
        tasks = parseJSON(text);
      } else {
        toast.error('Unsupported file format. Use .csv or .json');
        return;
      }
      setParsedTasks(tasks);
      setPreviewCount(tasks.length);
    } catch {
      toast.error('Failed to parse file');
      setParsedTasks(null);
      setPreviewCount(0);
    }
  };

  const handleImport = () => {
    if (!parsedTasks || parsedTasks.length === 0) {
      toast.error('No valid tasks to import');
      return;
    }
    importTasks(parsedTasks, mode);
    toast.success(`Imported ${parsedTasks.length} tasks`);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-xl dark:bg-gray-800 mx-4">
        <h2 className="mb-4 text-lg font-semibold">Import Tasks</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Select File (.csv or .json)</label>
            <input
              ref={fileRef}
              type="file"
              accept=".csv,.json"
              onChange={handleFileChange}
              className="w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-gray-700 dark:file:text-gray-200"
            />
          </div>

          {previewCount > 0 && (
            <p className="text-sm text-green-600 dark:text-green-400">
              Found {previewCount} tasks in {fileName}
            </p>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Import Mode</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="importMode"
                  checked={mode === 'merge'}
                  onChange={() => setMode('merge')}
                  className="accent-blue-600"
                />
                Merge with existing
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="importMode"
                  checked={mode === 'replace'}
                  onChange={() => setMode('replace')}
                  className="accent-blue-600"
                />
                Replace all
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={onClose}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleImport}
              disabled={!parsedTasks || parsedTasks.length === 0}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Import
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
