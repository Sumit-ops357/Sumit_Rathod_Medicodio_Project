import { useEffect, useState } from 'react';
import { getDeadlines, createDeadline, updateDeadline, deleteDeadline, getCases } from '../api/api';

const DL_TYPES    = ['Filing','Hearing','Response','Discovery','Settlement'];
const DL_STATUSES = ['Upcoming','Due Soon','Overdue','Completed'];
const STATUS_MAP  = { Upcoming:'upcoming','Due Soon':'duesoon',Overdue:'overdue',Completed:'completed' };
const EMPTY = { caseId:'', caseNumber:'', title:'', type:'Filing', dueDate:'', status:'Upcoming', notes:'' };

const daysUntil = (date) => {
  const diff = new Date(date) - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export default function DeadlinesPage() {
  const [deadlines, setDeadlines] = useState([]);
  const [cases, setCasesData]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [filterStatus, setFS]     = useState('');
  const [filterType, setFT]       = useState('');
  const [modal, setModal]         = useState(null);
  const [form, setForm]           = useState(EMPTY);
  const [editId, setEditId]       = useState(null);

  const fetchDL = async () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (filterStatus) params.status = filterStatus;
    if (filterType)   params.type   = filterType;
    const res = await getDeadlines(params);
    setDeadlines(res.data);
    setLoading(false);
  };

  useEffect(() => { getCases().then(r => setCasesData(r.data)); }, []);
  useEffect(() => { fetchDL(); }, [search, filterStatus, filterType]);

  const openAdd  = () => { setForm(EMPTY); setEditId(null); setModal('add'); };
  const openEdit = (d) => { setForm({ ...d, caseId: d.caseId?._id||d.caseId||'', dueDate: d.dueDate?.slice(0,10)||'' }); setEditId(d._id); setModal('edit'); };
  const closeModal = () => setModal(null);

  const handleCaseChange = (id) => {
    const c = cases.find(x => x._id === id);
    setForm(f => ({ ...f, caseId: id, caseNumber: c?.caseNumber || '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (modal === 'add') await createDeadline(form);
    else await updateDeadline(editId, form);
    closeModal(); fetchDL();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this deadline?')) return;
    await deleteDeadline(id); fetchDL();
  };

  const dueDayStyle = (date, status) => {
    const d = daysUntil(date);
    if (status === 'Completed') return { color:'var(--accent-emerald)' };
    if (d < 0) return { color:'var(--accent-rose)', fontWeight:700 };
    if (d <= 7) return { color:'var(--accent-amber)', fontWeight:600 };
    return { color:'var(--text-muted)' };
  };

  const dueDayText = (date, status) => {
    if (status === 'Completed') return '✓ Done';
    const d = daysUntil(date);
    if (d < 0) return `${Math.abs(d)}d overdue`;
    if (d === 0) return 'Today!';
    if (d === 1) return 'Tomorrow';
    return `In ${d} days`;
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">⏰ Deadlines</h1>
          <p className="page-subtitle">Track all critical case deadlines</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Deadline</button>
      </div>

      <div className="actions-row">
        <input className="search-input" placeholder="🔍 Search deadlines…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="filter-select" value={filterStatus} onChange={e => setFS(e.target.value)}>
          <option value="">All Statuses</option>
          {DL_STATUSES.map(s=><option key={s}>{s}</option>)}
        </select>
        <select className="filter-select" value={filterType} onChange={e => setFT(e.target.value)}>
          <option value="">All Types</option>
          {DL_TYPES.map(t=><option key={t}>{t}</option>)}
        </select>
        <div className="ml-auto" style={{color:'var(--text-muted)',fontSize:13}}>{deadlines.length} deadline{deadlines.length!==1?'s':''}</div>
      </div>

      <div className="glass-card">
        {loading ? (
          <div className="loading-msg">Loading deadlines…</div>
        ) : deadlines.length === 0 ? (
          <div className="empty-msg"><div className="empty-icon">⏰</div>No deadlines found</div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Title</th><th>Type</th><th>Case #</th><th>Due Date</th><th>Urgency</th><th>Status</th><th>Notes</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {deadlines.map(d => (
                  <tr key={d._id}>
                    <td style={{fontWeight:600,maxWidth:170}}>{d.title}</td>
                    <td><span className="badge badge-upcoming">{d.type}</span></td>
                    <td style={{color:'var(--accent-light)',fontWeight:600}}>{d.caseNumber || d.caseId?.caseNumber || '—'}</td>
                    <td style={{whiteSpace:'nowrap',fontSize:12,...dueDayStyle(d.dueDate, d.status)}}>
                      {new Date(d.dueDate).toLocaleDateString()}
                    </td>
                    <td style={{whiteSpace:'nowrap',fontSize:12,...dueDayStyle(d.dueDate,d.status)}}>
                      {dueDayText(d.dueDate, d.status)}
                    </td>
                    <td><span className={`badge badge-${STATUS_MAP[d.status]}`}>{d.status}</span></td>
                    <td style={{color:'var(--text-muted)',fontSize:12,maxWidth:150,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{d.notes||'—'}</td>
                    <td>
                      <div className="table-actions">
                        <button className="btn btn-edit btn-sm" onClick={()=>openEdit(d)}>✏</button>
                        <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(d._id)}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{modal==='add'?'➕ Add Deadline':'✏ Edit Deadline'}</h2>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group full">
                  <label className="form-label">Deadline Title *</label>
                  <input className="form-input" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
                </div>
                <div className="form-group full">
                  <label className="form-label">Linked Case *</label>
                  <select className="form-select" required value={form.caseId} onChange={e=>handleCaseChange(e.target.value)}>
                    <option value="">Select a case…</option>
                    {cases.map(c=><option key={c._id} value={c._id}>{c.caseNumber} – {c.title}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select className="form-select" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                    {DL_TYPES.map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    {DL_STATUSES.map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group full">
                  <label className="form-label">Due Date *</label>
                  <input type="date" className="form-input" required value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})} />
                </div>
                <div className="form-group full">
                  <label className="form-label">Notes</label>
                  <textarea className="form-textarea" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Additional notes or instructions…" />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-cancel" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{modal==='add'?'Add Deadline':'Save Changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
