import { useState } from 'react';
import { X, Lock, Trash2 } from 'lucide-react';
import './BookingModal.css'; // Reusing modal styles to keep consistency

export function AdminAuthModal({ onClose, onConfirm, desiredStatus, actionType }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      onConfirm();
    } else {
      setError('Senha incorreta! (Dica: admin123)');
    }
  };

  return (
    <div className="modal-overlay animate-fade-in" style={{zIndex: 100}}>
      <div className="modal-content animate-slide-up" style={{maxWidth: '400px'}}>
        <div className="modal-header">
          <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: actionType === 'delete' ? 'var(--danger)' : 'var(--warning)'}}>
            {actionType === 'delete' ? <Trash2 size={20} /> : <Lock size={20} />}
            <h2>Confirmação de Administrador</h2>
          </div>
          <button className="btn-icon" onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>
            {actionType === 'delete' ? (
              <>A exclusão deste agendamento requer <strong>aprovação do administrador</strong>.</>
            ) : (
              <>Avançar este serviço para <strong>{desiredStatus}</strong> requer aprovação do administrador do sistema.</>
            )}
          </p>
          
          <div className="form-group">
            <label className="form-label">Senha Administrativa</label>
            <input 
              required
              autoFocus
              type="password" 
              className="form-input" 
              placeholder="Digite a senha..."
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
            />
            {error && <span style={{color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.25rem'}}>{error}</span>}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
            <button 
              type="submit" 
              className={`btn ${actionType === 'delete' ? '' : 'btn-primary'}`}
              style={actionType === 'delete' ? {backgroundColor: 'var(--danger)', color: 'white'} : {backgroundColor: 'var(--warning)', color: '#000'}}
            >
              Validar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
