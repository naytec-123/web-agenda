import { FileDown, CalendarDays, FileSpreadsheet } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import './HistoryView.css';

export function HistoryView({ events, assignees }) {
  const completedEvents = events.filter(e => e.status === 'Concluído');

  const generatePDF = () => {
    if (completedEvents.length === 0) return;
    
    const doc = new jsPDF();
    doc.setFont("helvetica");
    doc.setFontSize(20);
    doc.text("Relatório de Serviços Executados", 14, 22);
    
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')}`, 14, 30);

    const tableColumn = ["ID", "Cliente", "Serviço", "Categoria", "Responsável", "Data", "Material", "Mão de Obra", "Comissão"];
    const tableRows = [];

    completedEvents.forEach(event => {
      const assignee = assignees.find(a => a.id === event.assigneeId);
      const profName = assignee ? assignee.name : "N/A";
      
      const eventData = [
        event.id.substring(0, 5),
        event.clientName || 'N/A',
        event.title,
        event.category,
        profName,
        `${event.date} ${event.time}`,
        event.materialCost || '-',
        event.laborCost || '-',
        event.commissionValue || '-'
      ];
      tableRows.push(eventData);
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 40,
      theme: 'grid',
      styles: { fontSize: 9 },
      headStyles: { fillColor: [52, 123, 66] } // Matching new primary color: #347b42
    });

    try {
      // Create a Blob URL and open it in a new tab instead of forcing a download.
      // This solves file corruption issues on some OS/Browsers and provides immediate visualization.
      const blob = doc.output('blob');
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (err) {
      console.error("Erro ao gerar PDF:", err);
      alert("Houve um erro em abrir o PDF no navegador. Tentando método alternativo...");
      doc.save(`relatorio-servicos-${new Date().getTime()}.pdf`);
    }
  };

  const generateExcel = () => {
    if (completedEvents.length === 0) return;
    
    // Preparando os dados limpos para a biblioteca nativa do Excel
    const excelData = completedEvents.map(event => {
      const assignee = assignees.find(a => a.id === event.assigneeId);
      return {
        "Cód": event.id.substring(0, 5),
        "Cliente": event.clientName || 'N/A',
        "Serviço": event.title,
        "Categoria": event.category,
        "Responsável": assignee ? assignee.name : "N/A",
        "Data de Execução": `${event.date} ${event.time}`,
        "Material": event.materialCost || '-',
        "Mão de Obra": event.laborCost || '-',
        "Comissão do Colaborador": event.commissionValue || '-'
      };
    });

    // Criação da Planilha
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Serviços Concluídos");

    try {
      // Escreve a planilha na memória como um Array Buffer
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
      
      // Constrói o Blob do tipo de documento Excel real (MIME Type)
      const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' });
      const url = URL.createObjectURL(data);
      
      // Roteia o download de forma imbatível no DOM via <a download>
      const a = document.createElement('a');
      a.href = url;
      a.download = `AgendaPro_Relatorio_${new Date().getTime()}.xlsx`;
      
      document.body.appendChild(a);
      a.click();
      
      // Procedimento de limpeza
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 100);
      
    } catch(err) {
      console.error("Erro interno no gerador Excel: ", err);
      alert("Houve um pequeno erro em compilar a Planilha. Tente Novamente.");
    }
  };

  return (
    <div className="history-wrapper glass-card animate-slide-up">
      <div className="history-header">
        <div className="header-info">
          <h2>Histórico de Serviços</h2>
          <p>Consulta a todos os agendamentos já marcados como Concluído.</p>
        </div>
        <div style={{display: 'flex', gap: '0.75rem'}}>
          <button 
            className="btn btn-secondary" 
            onClick={generateExcel} 
            disabled={completedEvents.length === 0}
          >
            <FileSpreadsheet size={18} className="text-success" />
            <span>Excel (CSV)</span>
          </button>
          <button 
            className="btn btn-primary" 
            onClick={generatePDF} 
            disabled={completedEvents.length === 0}
          >
            <FileDown size={18} />
            <span>Exportar PDF</span>
          </button>
        </div>
      </div>

      <div className="history-content">
        {completedEvents.length === 0 ? (
          <div className="empty-history text-tertiary">
            <CalendarDays size={48} className="empty-icon" />
            <p>Nenhum serviço concluído ainda.</p>
          </div>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Serviço</th>
                <th>Categoria</th>
                <th>Data / Hora</th>
                <th>Material</th>
                <th>Mão de Obra</th>
                <th>Comissão</th>
                <th>Responsável</th>
              </tr>
            </thead>
            <tbody>
              {completedEvents.map(event => {
                const assignee = assignees.find(a => a.id === event.assigneeId);
                return (
                  <tr key={event.id}>
                    <td className="fw-600" style={{color: 'var(--text-primary)'}}>{event.clientName}</td>
                    <td className="text-secondary">{event.title}</td>
                    <td><span className="cat-badge">{event.category}</span></td>
                    <td>{event.date} - {event.time}</td>
                    <td>{event.materialCost || '-'}</td>
                    <td>{event.laborCost || '-'}</td>
                    <td style={{color: 'var(--success)', fontWeight: 600}}>{event.commissionValue || '-'}</td>
                    <td>
                      {assignee ? (
                        <div className="mini-assignee">
                          <div className="mini-avatar" style={{backgroundColor: assignee.color}}>{assignee.avatar}</div>
                          <span>{assignee.name}</span>
                        </div>
                      ) : '-'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
