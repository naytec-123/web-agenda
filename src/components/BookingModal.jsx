import { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, MapPin, Receipt, User } from 'lucide-react';
import './BookingModal.css';

export function BookingModal({ onClose, onSave, assignees, categories }) {
  const [formData, setFormData] = useState({
    clientName: '',
    title: '',
    category: categories[0],
    customCategory: '',
    date: '',
    time: '',
    duration: '1h',
    location: '',
    materialCost: '',
    laborCost: '',
    commissionRate: '',
    assigneeId: '',
    status: 'Agendado'
  });

  const parseCurrency = (val) => {
    if (!val) return 0;
    const cleanStr = String(val).replace(/[R$\s.]/g, '').replace(',', '.');
    const num = parseFloat(cleanStr);
    return isNaN(num) ? 0 : num;
  };

  const laborValue = parseCurrency(formData.laborCost);
  const commissionRate = parseFloat(formData.commissionRate) || 0;
  const collaboratorCut = laborValue * (commissionRate / 100);
  const formattedCut = collaboratorCut > 0 ? `R$ ${collaboratorCut.toFixed(2).replace('.', ',')}` : 'R$ 0,00';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Calcula comissão ao salvar
    const lValue = parseCurrency(formData.laborCost);
    const cRate = parseFloat(formData.commissionRate) || 0;
    const cCut = lValue * (cRate / 100);
    
    const eventToSave = {
      ...formData,
      category: formData.category === 'Outros' && formData.customCategory 
        ? formData.customCategory 
        : formData.category,
      commissionValue: cCut > 0 ? `R$ ${cCut.toFixed(2).replace('.', ',')}` : ''
    };
    
    onSave(eventToSave);
  };

  return (
    <div className="modal-overlay animate-fade-in">
      <div className="modal-content animate-slide-up">
        <div className="modal-header">
          <h2>Novo Agendamento</h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-row">
            <div className="form-group flex-1">
              <label className="form-label">Nome do Cliente</label>
              <input 
                required
                type="text" 
                name="clientName" 
                className="form-input" 
                placeholder="Ex: Roberto Alves"
                value={formData.clientName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group flex-1">
              <label className="form-label">Título do Serviço</label>
              <input 
                required
                type="text" 
                name="title" 
                className="form-input" 
                placeholder="Ex: Instalação de Ar"
                value={formData.title}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label className="form-label">Categoria</label>
              <select name="category" className="form-select" value={formData.category} onChange={handleChange}>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            {formData.category === 'Outros' && (
              <div className="form-group flex-1">
                <label className="form-label">Qual categoria?</label>
                <input 
                  required
                  type="text" 
                  name="customCategory" 
                  className="form-input" 
                  placeholder="Especifique..."
                  value={formData.customCategory}
                  onChange={handleChange}
                />
              </div>
            )}
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label className="form-label">
                <CalendarIcon size={14} style={{display:'inline', marginRight:'4px'}}/> Data
              </label>
              <input required type="date" name="date" className="form-input" value={formData.date} onChange={handleChange} />
            </div>
            <div className="form-group flex-1">
              <label className="form-label">
                <Clock size={14} style={{display:'inline', marginRight:'4px'}}/> Hora
              </label>
              <input required type="time" name="time" className="form-input" value={formData.time} onChange={handleChange} />
            </div>
            <div className="form-group flex-1">
              <label className="form-label">Duração</label>
              <input type="text" name="duration" className="form-input" placeholder="ex: 2h" value={formData.duration} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group flex-2">
              <label className="form-label">
                <MapPin size={14} style={{display:'inline', marginRight:'4px'}}/> Local do Serviço
              </label>
              <input type="text" name="location" className="form-input" placeholder="Endereço completo" value={formData.location} onChange={handleChange} />
            </div>
            <div className="form-group flex-1">
              <label className="form-label">
                <Receipt size={14} style={{display:'inline', marginRight:'4px'}}/> Material
              </label>
              <input type="text" name="materialCost" className="form-input" placeholder="R$ 0,00" value={formData.materialCost} onChange={handleChange} />
            </div>
            <div className="form-group flex-1">
              <label className="form-label">
                <Receipt size={14} style={{display:'inline', marginRight:'4px'}}/> Mão de Obra
              </label>
              <input type="text" name="laborCost" className="form-input" placeholder="R$ 0,00" value={formData.laborCost} onChange={handleChange} />
            </div>
            
            <div className="form-group flex-1">
              <label className="form-label">
                % Comissão
              </label>
              <input type="number" step="0.1" name="commissionRate" className="form-input" placeholder="Ex: 30" value={formData.commissionRate} onChange={handleChange} />
              {formData.commissionRate && (
                <span style={{fontSize: '0.75rem', color: 'var(--success)', marginTop: '0.25rem', fontWeight: 600}}>
                  Receberá: {formattedCut}
                </span>
              )}
            </div>
          </div>

          <div className="form-group assign-box">
            <label className="form-label">
              <User size={14} style={{display:'inline', marginRight:'4px'}}/> Profissional Responsável (Execução)
            </label>
            <div className="assignee-selector">
              {assignees.map(a => (
                <div 
                  key={a.id} 
                  className={`assignee-option ${formData.assigneeId === a.id ? 'selected' : ''}`}
                  onClick={() => setFormData(prev => ({...prev, assigneeId: a.id}))}
                >
                  <div className="avatar" style={{backgroundColor: a.color}}>{a.avatar}</div>
                  <div className="assignee-opt-info">
                    <span className="name">{a.name}</span>
                    <span className="role">{a.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary btn-glow">Salvar Agendamento</button>
          </div>
        </form>
      </div>
    </div>
  );
}
