'use client';

import { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { useTheme } from 'next-themes';
import { useTaskStore } from '@/hooks/useTasks';
import { buildGanttRows, getTimeRange, GanttRow } from '@/lib/gantt-helpers';
import { DEPARTMENT_COLORS } from '@/lib/constants';
import { TaskModal } from './TaskModal';
import { Task, ViewMode } from '@/lib/types';

const BAR_HEIGHT = 24;
const ROW_HEIGHT = 36;
const HEADER_ROW_HEIGHT = 32;
const LABEL_WIDTH = 260;
const TOP_PADDING = 40;

export function GanttChart() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const tasks = useTaskStore((s) => s.tasks);
  const isHydrated = useTaskStore((s) => s.isHydrated);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const [viewMode, setViewMode] = useState<ViewMode>('Week');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    row: GanttRow;
  } | null>(null);
  const [chartWidth, setChartWidth] = useState(900);

  const rows = useMemo(() => buildGanttRows(tasks), [tasks]);
  const { minDate, maxDate } = useMemo(() => getTimeRange(tasks), [tasks]);

  // Calculate row Y positions
  const rowPositions = useMemo(() => {
    const positions: { y: number; height: number }[] = [];
    let currentY = TOP_PADDING;
    for (const row of rows) {
      const h = row.isHeader ? HEADER_ROW_HEIGHT : ROW_HEIGHT;
      positions.push({ y: currentY, height: h });
      currentY += h;
    }
    return positions;
  }, [rows]);

  const totalHeight = useMemo(() => {
    if (rowPositions.length === 0) return 200;
    const last = rowPositions[rowPositions.length - 1];
    return last.y + last.height + 20;
  }, [rowPositions]);

  // Responsive width
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setChartWidth(Math.max(containerRef.current.clientWidth - LABEL_WIDTH - 20, 400));
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // D3 time scale
  const xScale = useCallback(
    (date: Date) => {
      const totalMs = maxDate.getTime() - minDate.getTime();
      if (totalMs === 0) return 0;
      return ((date.getTime() - minDate.getTime()) / totalMs) * chartWidth;
    },
    [minDate, maxDate, chartWidth]
  );

  // Generate tick marks
  const ticks = useMemo(() => {
    const result: { date: Date; label: string }[] = [];
    const current = new Date(minDate);

    const intervalDays = viewMode === 'Day' ? 1 : viewMode === 'Week' ? 7 : 30;
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    while (current <= maxDate) {
      const label =
        viewMode === 'Month'
          ? `${months[current.getMonth()]} ${current.getFullYear()}`
          : `${current.getDate()}-${months[current.getMonth()]}`;
      result.push({ date: new Date(current), label });
      current.setDate(current.getDate() + intervalDays);
    }
    return result;
  }, [minDate, maxDate, viewMode]);

  const handleBarClick = (row: GanttRow) => {
    if (row.isHeader) return;
    const task = tasks.find((t) => t.id === row.id);
    if (task) setEditingTask(task);
  };

  if (!isHydrated) {
    return (
      <div className="animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700 h-64" />
    );
  }

  const today = new Date();
  const todayX = xScale(today);
  const todayInRange =
    today >= minDate && today <= maxDate;

  const textColor = isDark ? '#D1D5DB' : '#374151';
  const gridColor = isDark ? '#374151' : '#E5E7EB';
  const bgColor = isDark ? '#111827' : '#FFFFFF';
  const headerBg = isDark ? '#1F2937' : '#F9FAFB';

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Gantt Chart
        </h3>
        <div className="flex rounded-md border border-gray-300 dark:border-gray-600 overflow-hidden">
          {(['Day', 'Week', 'Month'] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1 text-xs font-medium transition-colors ${
                viewMode === mode
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={containerRef}
        id="gantt-container"
        className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700"
        style={{ background: bgColor }}
      >
        <svg
          ref={svgRef}
          width={LABEL_WIDTH + chartWidth + 20}
          height={totalHeight}
          className="select-none"
        >
          {/* Background */}
          <rect width="100%" height="100%" fill={bgColor} />

          {/* Axis ticks and grid */}
          {ticks.map((tick, i) => {
            const x = LABEL_WIDTH + xScale(tick.date);
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={TOP_PADDING - 5}
                  x2={x}
                  y2={totalHeight}
                  stroke={gridColor}
                  strokeWidth={0.5}
                />
                <text
                  x={x}
                  y={TOP_PADDING - 12}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize={10}
                >
                  {tick.label}
                </text>
              </g>
            );
          })}

          {/* Rows */}
          {rows.map((row, i) => {
            const pos = rowPositions[i];
            if (row.isHeader) {
              return (
                <g key={row.id}>
                  <rect
                    x={0}
                    y={pos.y}
                    width={LABEL_WIDTH + chartWidth + 20}
                    height={pos.height}
                    fill={headerBg}
                  />
                  <text
                    x={12}
                    y={pos.y + pos.height / 2 + 4}
                    fill={row.color}
                    fontSize={12}
                    fontWeight="bold"
                  >
                    {row.label}
                  </text>
                </g>
              );
            }

            const barX = LABEL_WIDTH + xScale(row.start);
            let barWidth = xScale(row.end) - xScale(row.start);
            if (barWidth < 4) barWidth = 4;
            const barY = pos.y + (pos.height - BAR_HEIGHT) / 2;

            return (
              <g
                key={row.id}
                className="cursor-pointer"
                onClick={() => handleBarClick(row)}
                onMouseEnter={(e) => {
                  const rect = containerRef.current?.getBoundingClientRect();
                  if (rect) {
                    setTooltip({
                      x: e.clientX - rect.left,
                      y: e.clientY - rect.top,
                      row,
                    });
                  }
                }}
                onMouseLeave={() => setTooltip(null)}
              >
                {/* Row background on hover */}
                <rect
                  x={0}
                  y={pos.y}
                  width={LABEL_WIDTH + chartWidth + 20}
                  height={pos.height}
                  fill="transparent"
                  className="hover:fill-gray-100 dark:hover:fill-gray-800"
                  style={{ opacity: 0.5 }}
                />

                {/* Label */}
                <text
                  x={24}
                  y={pos.y + pos.height / 2 + 4}
                  fill={textColor}
                  fontSize={11}
                >
                  {row.label.length > 32 ? row.label.substring(0, 30) + '...' : row.label}
                </text>

                {/* Bar or Milestone */}
                {row.isMilestone ? (
                  <polygon
                    points={`${barX},${barY + BAR_HEIGHT / 2} ${barX + 8},${barY} ${barX + 16},${barY + BAR_HEIGHT / 2} ${barX + 8},${barY + BAR_HEIGHT}`}
                    fill={row.color}
                    opacity={0.85}
                  />
                ) : (
                  <rect
                    x={barX}
                    y={barY}
                    width={barWidth}
                    height={BAR_HEIGHT}
                    rx={4}
                    fill={row.color}
                    opacity={0.85}
                    className="hover:opacity-100 transition-opacity"
                  />
                )}
              </g>
            );
          })}

          {/* Today line */}
          {todayInRange && (
            <g>
              <line
                x1={LABEL_WIDTH + todayX}
                y1={TOP_PADDING - 5}
                x2={LABEL_WIDTH + todayX}
                y2={totalHeight}
                stroke="#EF4444"
                strokeWidth={2}
                strokeDasharray="6 3"
              />
              <text
                x={LABEL_WIDTH + todayX}
                y={TOP_PADDING - 18}
                textAnchor="middle"
                fill="#EF4444"
                fontSize={10}
                fontWeight="bold"
              >
                Today
              </text>
            </g>
          )}

          {/* Label/Chart separator */}
          <line
            x1={LABEL_WIDTH}
            y1={0}
            x2={LABEL_WIDTH}
            y2={totalHeight}
            stroke={gridColor}
            strokeWidth={1}
          />
        </svg>

        {/* Tooltip */}
        {tooltip && (
          <div
            className="absolute z-30 rounded bg-gray-900 px-3 py-2 text-xs text-white shadow-lg pointer-events-none dark:bg-gray-700"
            style={{
              left: tooltip.x + 10,
              top: tooltip.y - 10,
            }}
          >
            <div className="font-medium">{tooltip.row.label}</div>
            <div className="text-gray-300">
              {tooltip.row.start.toLocaleDateString()} — {tooltip.row.end.toLocaleDateString()}
            </div>
            <div className="text-gray-400">{tooltip.row.department}</div>
          </div>
        )}
      </div>

      {editingTask && (
        <TaskModal mode="edit" task={editingTask} onClose={() => setEditingTask(null)} />
      )}
    </div>
  );
}
