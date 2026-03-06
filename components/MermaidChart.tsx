'use client';

import { useEffect, useRef, useState } from 'react';

interface MermaidChartProps {
  code: string;
}

export function MermaidChart({ code }: MermaidChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    import('mermaid').then((mermaid) => {
      if (cancelled) return;
      mermaid.default.initialize({ startOnLoad: false, theme: 'default' });

      if (ref.current) {
        ref.current.innerHTML = '';
        const id = 'mermaid-gantt-' + Date.now();
        mermaid.default
          .render(id, code)
          .then(({ svg }) => {
            if (!cancelled && ref.current) {
              ref.current.innerHTML = svg;
              setError(null);
            }
          })
          .catch((err) => {
            if (!cancelled) setError(err?.message || 'Failed to render Mermaid chart');
          });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [code]);

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
        Failed to render Mermaid chart: {error}
      </div>
    );
  }

  return <div ref={ref} className="overflow-x-auto" />;
}
