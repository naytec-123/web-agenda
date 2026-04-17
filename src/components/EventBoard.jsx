import { Clock, MapPin, CalendarDays, ReceiptText, ArrowRightCircle, Trash2, User } from 'lucide-react';
import './EventBoard.css';

export function EventBoard({ events, assignees, onUpdateStatus, onDelete }) {
  // Configurando cores para o status
  const getStatusBadge = (status) => {
    switch(status.toLowerCase()) {
      case 'concluído': return 'badge-success';
      case 'em andamento': return 'badge-warning';
      default: return 'badge-primary';
    }
  };

  const cycleStatus = (event) => {
    if (!onUpdateStatus) return;
    const current = event.status || 'Agendado';
    if (current === 'Agendado') onUpdateStatus(event.id, 'Em Andamento');
    else if (current === 'Em Andamento') onUpdateStatus(event.id, 'Concluído');
    else onUpdateStatus(event.id, 'Agendado'); // loop back if needed
  };

  return (
    <div className="event-board">
      <div className="board-grid">
        {events.map((event, index) => {
          const assignee = assignees.find(a => a.id === event.assigneeId);
          
          return (
            <div key={event.id} className="event-card glass-card animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="card-header">
                <span className={`badge ${getStatusBadge(event.status)}`}>{event.status}</span>
                <span className="event-category">{event.category}</span>
              </div>
              
              <div className="card-body">
                <h3 className="event-title">{event.title}</h3>
                <div className="event-details">
                  <div className="detail-item">
                    <CalendarDays size={14} className="detail-icon" />
                    <span>{event.date}</span>
                  </div>
                  <div className="detail-item">
                    <Clock size={14} className="detail-icon" />
                    <span>{event.time} ({event.duration})</span>
                  </div>
                  {event.clientName && (
                    <div className="detail-item">
                      <User size={14} className="detail-icon" />
                      <span className="truncate" style={{fontWeight: 600, color: 'var(--text-primary)'}}>{event.clientName}</span>
                    </div>
                  )}
                  {event.location && (
                    <div className="detail-item">
                      <MapPin size={14} className="detail-icon" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  )}
                  {(event.materialCost || event.laborCost) && (
                    <div className="detail-item tooltip" style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem', marginTop: '0.2rem'}}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.4rem'}}>
                        <ReceiptText size={14} className="detail-icon" />
                        <span style={{fontSize: '0.8rem'}}>Material: <b style={{color: 'var(--text-primary)'}}>{event.materialCost || 'R$ -'}</b></span>
                      </div>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.4rem'}}>
                        <ReceiptText size={14} className="detail-icon" />
                        <span style={{fontSize: '0.8rem'}}>Mão de Obra: <b style={{color: 'var(--accent)'}}>{event.laborCost || 'R$ -'}</b></span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="card-footer">
                <div className="assignee-info">
                  {assignee ? (
                    <>
                      <div className="avatar" style={{backgroundColor: assignee.color}}>
                        {assignee.avatar}
                      </div>
                      <div className="assignee-meta">
                        <span className="assignee-label">Responsável</span>
                        <span className="assignee-name">{assignee.name}</span>
                        {event.commissionValue && (
                          <span style={{fontSize: '0.7rem', color: 'var(--success)', fontWeight: 600}}>
                            Ganhos: {event.commissionValue} ({event.commissionRate}%)
                          </span>
                        )}
                      </div>
                    </>
                  ) : (
                    <span className="unassigned">Sem responsável</span>
                  )}
                </div>
                
                <div style={{display: 'flex', gap: '0.5rem'}}>
                  <button 
                    className="btn-icon btn-danger-hover" 
                    onClick={() => onDelete && onDelete(event.id)}
                    title="Excluir Agendamento"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button 
                    className="btn btn-secondary btn-sm" 
                    onClick={() => cycleStatus(event)}
                    title="Atualizar Status"
                  >
                    <ArrowRightCircle size={14} /> Status
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {events.length === 0 && (
          <div className="empty-state">
            <CalendarDays size={48} className="empty-icon text-tertiary" />
            <h3>Nenhum agendamento</h3>
            <p>Clique em "Novo Agendamento" para começar.</p>
          </div>
        )}
      </div>
    </div>
  );
}
