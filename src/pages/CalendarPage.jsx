import React, { useMemo, useState } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import TaskFormModal from '../components/TaskFormModal';
import { PriorityBadge, StatusBadge, formatDateShort } from '../components/WorkspaceUI';
import { CalendarIcon, PlusIcon } from '../components/Icons';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toIsoDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export default function CalendarPage() {
  const { projects, tasks, addTask, toggleTaskCompletion } = useWorkspace();
  const [currentMonth, setCurrentMonth] = useState(() => new Date(2026, 11, 1)); // Dec 2026
  const [selectedDate, setSelectedDate] = useState('2026-12-11');
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const eventsByDate = useMemo(() => {
    const map = {};
    const pushItem = (dateKey, item) => {
      if (!dateKey) return;
      if (!map[dateKey]) map[dateKey] = [];
      map[dateKey].push(item);
    };

    projects.forEach((p) => {
      pushItem(p.deadline, { kind: 'project', data: p });
    });
    tasks.forEach((t) => {
      pushItem(t.dueDate, { kind: 'task', data: t });
    });
    return map;
  }, [projects, tasks]);

  const calendarCells = useMemo(() => {
    const firstDayIdx = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDayIdx; i += 1) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push(toIsoDate(year, month, d));
    }
    return cells;
  }, [year, month]);

  const monthLabel = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const selectedItems = eventsByDate[selectedDate] || [];

  return (
    <div className="ws-page">
      <div className="ws-calendar-layout">
        {/* Month Grid */}
        <section className="ws-panel" aria-label="Monthly schedule">
          <div className="ws-panel-header">
            <div>
              <h3 className="ws-panel-title">{monthLabel}</h3>
              <p className="ws-panel-subtitle">Click a day to inspect or schedule tasks</p>
            </div>
            <div className="ws-calendar-nav">
              <button
                type="button"
                className="ws-btn-secondary sm"
                onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
              >
                Prev
              </button>
              <button
                type="button"
                className="ws-btn-secondary sm"
                onClick={() => {
                  setCurrentMonth(new Date(2026, 11, 1));
                  setSelectedDate('2026-12-11');
                }}
              >
                Today
              </button>
              <button
                type="button"
                className="ws-btn-secondary sm"
                onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
              >
                Next
              </button>
            </div>
          </div>

          <div className="ws-calendar-grid">
            {WEEKDAYS.map((day) => (
              <div key={day} className="ws-calendar-weekday">
                {day}
              </div>
            ))}
            {calendarCells.map((iso, idx) => {
              if (!iso) {
                return <div key={`empty-${idx}`} className="ws-calendar-cell empty" />;
              }
              const dayNum = Number(iso.split('-')[2]);
              const items = eventsByDate[iso] || [];
              const isSelected = iso === selectedDate;
              const isToday = iso === '2026-12-11';

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setSelectedDate(iso)}
                  className={`ws-calendar-cell ${isSelected ? 'selected' : ''} ${
                    isToday ? 'today' : ''
                  }`}
                >
                  <span className="ws-calendar-day-num">{dayNum}</span>
                  {items.length > 0 && (
                    <div className="ws-calendar-dots">
                      {items.slice(0, 3).map((item, i) => (
                        <span
                          key={i}
                          className={`ws-cal-dot ${
                            item.kind === 'project' ? 'project' : 'task'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Day Agenda */}
        <section className="ws-panel" aria-label="Selected day agenda">
          <div className="ws-panel-header">
            <div>
              <h3 className="ws-panel-title">{formatDateShort(selectedDate)}</h3>
              <p className="ws-panel-subtitle">
                {selectedItems.length}{' '}
                {selectedItems.length === 1 ? 'milestone or task' : 'milestones & tasks'}
              </p>
            </div>
            <button
              type="button"
              className="ws-btn-primary sm"
              onClick={() => setIsTaskModalOpen(true)}
            >
              <PlusIcon />
              <span>Add Task</span>
            </button>
          </div>

          {selectedItems.length === 0 ? (
            <div className="ws-day-empty">
              <CalendarIcon />
              <p>Nothing scheduled for this date yet.</p>
              <button
                type="button"
                className="ws-btn-secondary sm"
                onClick={() => setIsTaskModalOpen(true)}
              >
                Schedule a task
              </button>
            </div>
          ) : (
            <div className="ws-day-agenda">
              {selectedItems.map((item, idx) =>
                item.kind === 'project' ? (
                  <div key={`p-${item.data.id}-${idx}`} className="ws-agenda-card project">
                    <div className="ws-agenda-top">
                      <span className="ws-agenda-kind">Project Deadline</span>
                      <StatusBadge status={item.data.status} />
                    </div>
                    <h4>{item.data.name}</h4>
                    <p>{item.data.description}</p>
                  </div>
                ) : (
                  <div key={`t-${item.data.id}-${idx}`} className="ws-agenda-card task">
                    <div className="ws-agenda-top">
                      <span className="ws-agenda-kind">Task Due</span>
                      <PriorityBadge priority={item.data.priority} />
                    </div>
                    <h4>{item.data.title}</h4>
                    <button
                      type="button"
                      className="ws-text-btn"
                      onClick={() => toggleTaskCompletion(item.data.id)}
                    >
                      {item.data.completed ? 'Mark as pending' : 'Mark as completed'}
                    </button>
                  </div>
                )
              )}
            </div>
          )}
        </section>
      </div>

      <TaskFormModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={addTask}
        projects={projects}
        defaultDate={selectedDate}
      />
    </div>
  );
}
