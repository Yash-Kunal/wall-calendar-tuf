'use client';

import { useEffect, useMemo, useState } from 'react';

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const MONTH_SCENERY = [
  {
    src: 'https://images.unsplash.com/photo-1545586860-95d2040c1680?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'January snowy mountain valley',
  },
  {
    src: 'https://images.unsplash.com/photo-1518627675569-e9d4fb90cdb5?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'February frosty pine forest',
  },
  {
    src: 'https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?auto=format&fit=crop&w=1400&q=80',
    alt: 'March misty green hills',
  },
  {
    src: 'https://images.unsplash.com/photo-1586902197503-e71026292412?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'Summer car',
  },
  {
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80',
    alt: 'May alpine ridge with clear sky',
  },
  {
    src: 'https://images.unsplash.com/photo-1506462549935-b85479a37448?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'June bright green mountain landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1567960699877-b134ad1caef8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'July summer lake and mountains',
  },
  {
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80',
    alt: 'August highland lake view',
  },
  {
    src: 'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=1400&q=80',
    alt: 'September golden forest hills',
  },
  {
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80',
    alt: 'October rugged autumn mountains',
  },
  {
    src: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=80',
    alt: 'November foggy mountain morning',
  },
  {
    src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'December snowy winter wilderness',
  },
];

function toStartOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isBetween(date, start, end) {
  const time = date.getTime();
  return time > start.getTime() && time < end.getTime();
}

function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getMonthLabel(date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function getCalendarGrid(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - startOffset);

  const days = [];
  for (let i = 0; i < 42; i += 1) {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    days.push(d);
  }
  return days;
}

function notesStorageKey(monthDate, startDate, endDate) {
  const monthKey = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, '0')}`;
  const startKey = startDate ? formatDateKey(startDate) : 'none';
  const endKey = endDate ? formatDateKey(endDate) : 'none';
  return `calendar-notes:${monthKey}:${startKey}:${endKey}`;
}

export default function WallCalendar() {
  const [currentMonth, setCurrentMonth] = useState(() => new Date());
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [notes, setNotes] = useState('');

  const monthLabel = useMemo(() => getMonthLabel(currentMonth), [currentMonth]);
  const gridDays = useMemo(() => getCalendarGrid(currentMonth), [currentMonth]);

  const activeNoteKey = useMemo(
    () => notesStorageKey(currentMonth, rangeStart, rangeEnd),
    [currentMonth, rangeStart, rangeEnd]
  );

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const saved = window.localStorage.getItem(activeNoteKey);
    setNotes(saved ?? '');
  }, [activeNoteKey]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    window.localStorage.setItem(activeNoteKey, notes);
  }, [activeNoteKey, notes]);

  function handlePrevMonth() {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    setRangeStart(null);
    setRangeEnd(null);
  }

  function handleNextMonth() {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    setRangeStart(null);
    setRangeEnd(null);
  }

  function handleDayClick(day) {
    const picked = toStartOfDay(day);

    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(picked);
      setRangeEnd(null);
      return;
    }

    if (picked.getTime() < rangeStart.getTime()) {
      setRangeStart(picked);
      setRangeEnd(null);
      return;
    }

    setRangeEnd(picked);
  }

  function getSelectionLabel() {
    if (!rangeStart) return 'No date range selected';
    if (rangeStart && !rangeEnd) return `Start: ${formatDateKey(rangeStart)} (pick end date)`;
    return `Range: ${formatDateKey(rangeStart)} to ${formatDateKey(rangeEnd)}`;
  }

  const monthShort = new Intl.DateTimeFormat('en-US', { month: 'short' }).format(currentMonth);
  const yearFull = new Intl.DateTimeFormat('en-US', { year: 'numeric' }).format(currentMonth);
  const photo = MONTH_SCENERY[currentMonth.getMonth()];

  return (
    <main className="page-shell">
      <section className="calendar-stage" aria-label="Interactive wall calendar">
        <div className="calendar-hanger" aria-hidden="true" />

        <article className="wall-sheet">
          <header className="hero-panel">
            <img
              src={photo.src}
              alt={photo.alt}
              className="hero-image"
            />

            <div className="hero-wedge left" aria-hidden="true" />
            <div className="hero-wedge right" aria-hidden="true" />

            <div className="hero-year-left">
              <span className="hero-year">{yearFull}</span>
            </div>

            <div className="hero-badge">
              <strong className="hero-month">{monthShort.toUpperCase()}</strong>
            </div>

            <div className="spiral-binding" aria-hidden="true" />
          </header>

          <section className="body-panel">
            <div className="notes-panel">
              <h2>Notes</h2>
              <p className="selection-label">{getSelectionLabel()}</p>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write notes for this month or selected range..."
                aria-label="Calendar notes"
              />
            </div>

            <div className="grid-panel">
              <div className="month-header">
                <button type="button" onClick={handlePrevMonth} aria-label="Previous month">
                  ◀
                </button>
                <h2>{monthLabel}</h2>
                <button type="button" onClick={handleNextMonth} aria-label="Next month">
                  ▶
                </button>
              </div>

              <div className="day-names" role="row">
                {DAY_NAMES.map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>

              <div className="date-grid">
                {gridDays.map((day) => {
                  const inCurrentMonth = day.getMonth() === currentMonth.getMonth();
                  const isStart = rangeStart && isSameDay(day, rangeStart);
                  const isEnd = rangeEnd && isSameDay(day, rangeEnd);
                  const inRange = rangeStart && rangeEnd && isBetween(day, rangeStart, rangeEnd);
                  const isToday = isSameDay(day, toStartOfDay(new Date()));

                  const classNames = [
                    'day-cell',
                    inCurrentMonth ? '' : 'muted',
                    isStart ? 'start' : '',
                    isEnd ? 'end' : '',
                    inRange ? 'between' : '',
                    isToday ? 'today' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <button
                      key={day.toISOString()}
                      type="button"
                      className={classNames}
                      onClick={() => handleDayClick(day)}
                      aria-label={`Select ${formatDateKey(day)}`}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </article>
      </section>
    </main>
  );
}
