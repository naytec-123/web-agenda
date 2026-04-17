import { CalendarDays, LayoutDashboard, Settings, UserPlus, ShieldAlert, FileText } from 'lucide-react';
import './Sidebar.css';

export function Sidebar({ currentView, setCurrentView, assignees }) {
  return (
    <aside className="sidebar glass">
      <div className="sidebar-header">
        <div className="logo-container">
          <img src="/logo.png" alt="Limas Reparos Logo" className="brand-logo" />
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <p className="nav-label">Visualização</p>
          <button 
            className={`nav-item ${currentView === 'board' ? 'active' : ''}`}
            onClick={() => setCurrentView('board')}
          >
            <LayoutDashboard size={20} />
            <span>Mural de Eventos</span>
          </button>
          <button 
            className={`nav-item ${currentView === 'calendar' ? 'active' : ''}`}
            onClick={() => setCurrentView('calendar')}
          >
            <CalendarDays size={20} />
            <span>Calendário</span>
          </button>
          <button 
            className={`nav-item ${currentView === 'history' ? 'active' : ''}`}
            onClick={() => setCurrentView('history')}
          >
            <FileText size={20} />
            <span>Histórico / Relatórios</span>
          </button>
        </div>

        <div className="nav-section">
          <p className="nav-label">Equipe</p>
          <div className="team-members">
            {assignees.map(a => (
              <div key={a.id} className="team-member">
                <div className="avatar" style={{backgroundColor: a.color}}>{a.avatar}</div>
                <span>{a.name}</span>
              </div>
            ))}
          </div>
          <button 
            className={`nav-item btn-secondary ${currentView === 'admin' ? 'active' : ''}`}
            style={{marginTop: '0.5rem', width: '100%', justifyContents: 'center'}}
            onClick={() => setCurrentView('admin')}
          >
            <UserPlus size={16} />
            <span>Novo Profissional</span>
          </button>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button 
          className={`nav-item ${currentView === 'admin' ? 'active' : ''}`}
          onClick={() => setCurrentView('admin')}
        >
          <ShieldAlert size={20} />
          <span>Administração</span>
        </button>
      </div>
    </aside>
  );
}
