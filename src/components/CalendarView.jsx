import { useState } from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  addDays, 
  isSameMonth, 
  isSameDay, 
  parseISO 
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import './CalendarView.css';

export function CalendarView({ events, assignees, onUpdateStatus, onDelete }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  // Build the grid
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "d";
  const rows = [];
  let days = [];
  let day = startDate;
  let formattedDate = "";

  // Helper to render event chip
  const renderEventChip = (event) => {
    const assignee = assignees.find(a => a.id === event.assigneeId);
    const color = assignee ? assignee.color : 'var(--primary)';
    
    return (
      <div 
        key={event.id} 
        className="calendar-event-chip"
        title={`${event.title} - ${event.status}`}
        style={{ borderLeftColor: color }}
      >
        <div style={{display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden'}}>
          <span className="chip-time">{event.time}</span>
          <span className="chip-title truncate">{event.title}</span>
        </div>
        <button 
          className="chip-del-btn"
          onClick={(e) => { e.stopPropagation(); onDelete && onDelete(event.id); }}
        >
          <X size={12} />
        </button>
      </div>
    );
  };

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, dateFormat);
      const cloneDay = day;
      
      // Filter events for this day
      // Note: event.date is likely YYYY-MM-DD
      const dayEvents = events.filter(e => {
        try {
          const eDate = parseISO(e.date);
          return isSameDay(eDate, cloneDay);
        } catch { return false; }
      });

      days.push(
        <div 
          className={`calendar-cell ${!isSameMonth(day, monthStart) ? 'disabled' : ''} ${isSameDay(day, new Date()) ? 'today' : ''}`}
          key={day.toString()}
        >
          <span className="calendar-day-num">{formattedDate}</span>
          <div className="calendar-events-container">
            {dayEvents.map(e => renderEventChip(e))}
          </div>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div className="calendar-row" key={day.toString()}>
        {days}
      </div>
    );
    days = [];
  }

  // Days of week header
  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  return (
    <div className="calendar-wrapper glass-card animate-slide-up">
      <div className="calendar-header">
        <h2>{format(currentDate, 'MMMM yyyy', { locale: ptBR }).toUpperCase()}</h2>
        <div className="calendar-nav">
          <button className="btn-icon" onClick={prevMonth}><ChevronLeft size={20} /></button>
          <button className="btn btn-secondary" onClick={() => setCurrentDate(new Date())}>Hoje</button>
          <button className="btn-icon" onClick={nextMonth}><ChevronRight size={20} /></button>
        </div>
      </div>
      
      <div className="calendar-grid">
        <div className="calendar-weekdays">
          {weekDays.map(wkDay => (
            <div className="weekday-name" key={wkDay}>{wkDay}</div>
          ))}
        </div>
        <div className="calendar-body">
          {rows}
        </div>
      </div>
    </div>
  );
}
