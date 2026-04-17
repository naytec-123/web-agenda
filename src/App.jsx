import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { EventBoard } from './components/EventBoard';
import { BookingModal } from './components/BookingModal';
import { AdminPanel } from './components/AdminPanel';
import { CalendarView } from './components/CalendarView';
import { HistoryView } from './components/HistoryView';
import { AdminAuthModal } from './components/AdminAuthModal';
import { Plus } from 'lucide-react';
import './App.css';

// Initial Mock Data
const INITIAL_ASSIGNEES = [
  { id: '1', name: 'Carlos Silva', avatar: 'CS', color: '#3b82f6', role: 'Técnico' },
  { id: '2', name: 'Ana Lima', avatar: 'AL', color: '#10b981', role: 'Especialista' },
  { id: '3', name: 'Marcos Rocha', avatar: 'MR', color: '#f59e0b', role: 'Auxiliar' },
];

const INITIAL_EVENTS = [
  {
    id: 'e1',
    title: 'Troca de fiação',
    category: 'Manutenção',
    date: '2026-04-16',
    time: '14:00',
    duration: '2h',
    assigneeId: '1',
    status: 'Agendado',
    location: 'Rua das Flores, 123',
    price: 'R$ 250,00'
  },
  {
    id: 'e2',
    title: 'Análise de Estrutura',
    category: 'Consultoria',
    date: '2026-04-17',
    time: '09:00',
    duration: '4h',
    assigneeId: '2',
    status: 'Em Andamento',
    location: 'Av. Paulista, 1000',
    price: 'R$ 800,00'
  }
];

const INITIAL_CATEGORIES = ['Manutenção', 'Instalação', 'Consultoria', 'Limpeza', 'Outros'];

function App() {
  const [currentView, setCurrentView] = useState('board');
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [assignees, setAssignees] = useState(INITIAL_ASSIGNEES);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  const handleAddEvent = (newEvent) => {
    setEvents([...events, { ...newEvent, id: Math.random().toString() }]);
    setIsModalOpen(false);
  };

  const updateEventStatus = (eventId, newStatus) => {
    setPendingAction({ type: 'status', eventId, newStatus });
    setAuthModalOpen(true);
  };

  const deleteEvent = (id) => {
    setPendingAction({ type: 'delete', eventId: id });
    setAuthModalOpen(true);
  };

  const confirmAdminAction = () => {
    if (pendingAction?.type === 'status') {
      setEvents(events.map(ev => 
        ev.id === pendingAction.eventId ? { ...ev, status: pendingAction.newStatus } : ev
      ));
    } else if (pendingAction?.type === 'delete') {
      setEvents(events.filter(e => e.id !== pendingAction.eventId));
    }
    setAuthModalOpen(false);
    setPendingAction(null);
  };

  return (
    <div className="app-layout">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} assignees={assignees} />
      
      <main className="main-content">
        <header className="main-header glass">
          <div className="header-title">
            <h1>
              {currentView === 'board' ? 'Mural de Eventos' : 
               currentView === 'calendar' ? 'Calendário' : 
               currentView === 'history' ? 'Histórico / Relatórios' : 'Configurações'}
            </h1>
            <p className="text-tertiary">Gerencie seus serviços agendados e equipes.</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} />
              <span>Novo Agendamento</span>
            </button>
          </div>
        </header>

        <div className="content-area animate-fade-in">
          {currentView === 'board' ? (
            <EventBoard events={events} assignees={assignees} onUpdateStatus={updateEventStatus} onDelete={deleteEvent} />
          ) : currentView === 'admin' ? (
            <AdminPanel 
              categories={categories} 
              setCategories={setCategories} 
              assignees={assignees} 
              setAssignees={setAssignees} 
            />
          ) : currentView === 'history' ? (
            <HistoryView 
              events={events}
              assignees={assignees}
            />
          ) : (
            <CalendarView 
              events={events} 
              assignees={assignees} 
              onUpdateStatus={updateEventStatus}
              onDelete={deleteEvent}
            />
          )}
        </div>
      </main>

      {isModalOpen && (
        <BookingModal 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleAddEvent}
          assignees={assignees}
          categories={categories}
        />
      )}

      {authModalOpen && (
        <AdminAuthModal 
          onClose={() => {setAuthModalOpen(false); setPendingAction(null)}}
          onConfirm={confirmAdminAction}
          desiredStatus={pendingAction?.newStatus}
          actionType={pendingAction?.type}
        />
      )}
    </div>
  );
}

export default App;
