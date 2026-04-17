import { useState } from 'react';
import { Tag, Users, Plus, Trash2, ShieldAlert } from 'lucide-react';
import './AdminPanel.css';

export function AdminPanel({ categories, setCategories, assignees, setAssignees }) {
  const [activeTab, setActiveTab] = useState('professionals');
  
  // States for new professional
  const [newProfName, setNewProfName] = useState('');
  const [newProfRole, setNewProfRole] = useState('');
  const [newProfColor, setNewProfColor] = useState('#3b82f6');
  
  // States for new category
  const [newCategory, setNewCategory] = useState('');

  const handleAddProfessional = (e) => {
    e.preventDefault();
    if (!newProfName.trim()) return;
    
    // Generate simple avatar text
    const words = newProfName.split(' ');
    const avatarTxt = words.length > 1 
      ? words[0][0] + words[words.length - 1][0]
      : words[0].slice(0, 2).toUpperCase();

    const newAssignee = {
      id: Math.random().toString(),
      name: newProfName,
      role: newProfRole || 'Membro',
      avatar: avatarTxt.toUpperCase(),
      color: newProfColor
    };
    
    setAssignees([...assignees, newAssignee]);
    setNewProfName('');
    setNewProfRole('');
  };

  const handleRemoveProfessional = (id) => {
    setAssignees(assignees.filter(a => a.id !== id));
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategory.trim() || categories.includes(newCategory.trim())) return;
    
    setCategories([...categories, newCategory.trim()]);
    setNewCategory('');
  };

  const handleRemoveCategory = (catToRemove) => {
    if (catToRemove === 'Outros') return; // Prevent removing "Outros"
    setCategories(categories.filter(c => c !== catToRemove));
  };

  return (
    <div className="admin-panel animate-fade-in">
      <div className="admin-header glass-card">
        <ShieldAlert size={24} className="admin-icon" />
        <h2>Painel do Administrador</h2>
        <p>Gerencie as configurações críticas da aplicação.</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'professionals' ? 'active' : ''}`}
          onClick={() => setActiveTab('professionals')}
        >
          <Users size={18} />
          <span>Equipe e Profissionais</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          <Tag size={18} />
          <span>Categorias de Serviços</span>
        </button>
      </div>

      <div className="admin-content glass-card">
        {activeTab === 'professionals' && (
          <div className="tab-pane animate-slide-up">
            <div className="pane-header">
              <h3>Profissionais Cadastrados</h3>
              <p className="text-tertiary">Estes membros aparecerão na seleção de agendamento.</p>
            </div>
            
            <div className="admin-list professionals-list">
              {assignees.map(a => (
                <div key={a.id} className="admin-list-item">
                  <div className="prof-info">
                    <div className="avatar" style={{backgroundColor: a.color}}>{a.avatar}</div>
                    <div className="prof-details">
                      <span className="prof-name">{a.name}</span>
                      <span className="prof-role">{a.role}</span>
                    </div>
                  </div>
                  <button className="btn-icon btn-danger-hover" onClick={() => handleRemoveProfessional(a.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="add-box">
              <h4>Adicionar Novo Profissional</h4>
              <form className="add-form" onSubmit={handleAddProfessional}>
                <div className="form-row">
                  <div className="form-group flex-2">
                    <label className="form-label">Nome Completo</label>
                    <input required type="text" className="form-input" value={newProfName} onChange={e => setNewProfName(e.target.value)} placeholder="Ex: Roberto Gomes" />
                  </div>
                  <div className="form-group flex-1">
                    <label className="form-label">Cargo</label>
                    <input type="text" className="form-input" value={newProfRole} onChange={e => setNewProfRole(e.target.value)} placeholder="Ex: Analista" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Cor</label>
                    <input type="color" className="color-picker" value={newProfColor} onChange={e => setNewProfColor(e.target.value)} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{alignSelf: 'flex-start'}}>
                  <Plus size={16} /> Salvar Profissional
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="tab-pane animate-slide-up">
            <div className="pane-header">
              <h3>Categorias de Serviços</h3>
              <p className="text-tertiary">Categorias disponíveis para classificar rapidamente um agendamento.</p>
            </div>
            
            <div className="admin-list categories-list">
              {categories.map(cat => (
                <div key={cat} className="admin-list-item">
                  <span className="cat-name">{cat}</span>
                  {cat !== 'Outros' && (
                    <button className="btn-icon btn-danger-hover" onClick={() => handleRemoveCategory(cat)}>
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="add-box">
              <h4>Adicionar Nova Categoria</h4>
              <form className="add-form" onSubmit={handleAddCategory}>
                <div className="form-group" style={{maxWidth: '300px'}}>
                  <label className="form-label">Título da Categoria</label>
                  <div className="flex gap-2">
                    <input required type="text" className="form-input" value={newCategory} onChange={e => setNewCategory(e.target.value)} placeholder="Ex: Orçamento" />
                    <button type="submit" className="btn btn-primary">Adicionar</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
