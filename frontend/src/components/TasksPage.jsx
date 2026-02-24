import { useEffect, useState } from 'react';
import { getTasks, createTask, updateTask, deleteTask, getCases } from '../api/api';

const TASK_STATUSES = ['Todo','In Progress','Completed'];
const PRIORITIES    = ['High','Medium','Low'];
const STATUS_MAP    = { 'Todo':'todo','In Progress':'inprogress','Completed':'completed' };
const EMPTY = { caseId:'', caseNumber:'', title:'', description:'', assignedTo:'', status:'Todo', priority:'Medium', completionPercentage:0, dueDate:'' };

export default function TasksPage() {
  const [tasks, setTasks]       = useState([]);
  const [cases, setCasesData]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [filterStatus, setFS]   = useState('');
  const [filterPriority, setFP] = useState('');
  const [modal, setModal]       = useState(null);
  const [form, setForm]         = useState(EMPTY);
  const [editId, setEditId]     = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (filterStatus)   params.status   = filterStatus;
    if (filterPriority) params.priority = filterPriority;
    const res = await getTasks(params);
    setTasks(res.data);
    setLoading(false);
  };

  useEffect(() => { getCases().then(r => setCasesData(r.data)); }, []);
  useEffect(() => { fetchTasks(); }, [search, filterStatus, filterPriority]);

  const openAdd  = () => { setForm(EMPTY); setEditId(null); setModal('add'); };
  const openEdit = (t) => { setForm({ ...t, caseId: t.caseId?._id||t.caseId||'', dueDate: t.dueDate?.slice(0,10)||'' }); setEditId(t._id); setModal('edit'); };
  const closeModal = () => setModal(null);

  const handleCaseChange = (id) => {
    const c = cases.find(x => x._id === id);
    setForm(f => ({ ...f, caseId: id, caseNumber: c?.caseNumber || '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (modal === 'add') await createTask(form);
    else await updateTask(editId, form);
    closeModal(); fetchTasks();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await deleteTask(id); fetchTasks();
  };

  // completion color
  const pctColor = (pct) => pct >= 80 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#f43f5e';

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">✓ Tasks</h1>
          <p className="page-subtitle">Track and manage all case tasks</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Task</button>
      </div>

      <div className="actions-row">
        <input className="search-input" placeholder="🔍 Search tasks…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="filter-select" value={filterStatus} onChange={e => setFS(e.target.value)}>
          <option value="">All Statuses</option>
          {TASK_STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="filter-select" value={filterPriority} onChange={e => setFP(e.target.value)}>
          <option value="">All Priorities</option>
          {PRIORITIES.map(p => <option key={p}>{p}</option>)}
        </select>
        <div className="ml-auto" style={{color:'var(--text-muted)',fontSize:13}}>{tasks.length} task{tasks.length!==1?'s':''}</div>
      </div>

      <div className="glass-card">
        {loading ? (
          <div className="loading-msg">Loading tasks…</div>
        ) : tasks.length === 0 ? (
          <div className="empty-msg"><div className="empty-icon">✓</div>No tasks found</div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Title</th><th>Case #</th><th>Assigned To</th><th>Status</th><th>Priority</th><th>Progress</th><th>Due Date</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {tasks.map(t => (
                  <tr key={t._id}>
                    <td style={{fontWeight:500,maxWidth:180}}>{t.title}</td>
                    <td style={{color:'var(--accent-light)',fontWeight:600,whiteSpace:'nowrap'}}>{t.caseNumber || t.caseId?.caseNumber || '—'}</td>
                    <td>{t.assignedTo}</td>
                    <td><span className={`badge badge-${STATUS_MAP[t.status]}`}>{t.status}</span></td>
                    <td><span className={`badge badge-${t.priority.toLowerCase()}`}>{t.priority}</span></td>
                    <td style={{minWidth:120}}>
                      <div className="progress-label">{t.completionPercentage}%</div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width:`${t.completionPercentage}%`, background: pctColor(t.completionPercentage) }} />
                      </div>
                    </td>
                    <td style={{color:'var(--text-muted)',fontSize:12,whiteSpace:'nowrap'}}>
                      {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}
                    </td>
                    <td>
                      <div className="table-actions">
                        <button className="btn btn-edit btn-sm" onClick={() => openEdit(t)}>✏</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t._id)}>🗑</button>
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
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{modal==='add'?'➕ Add Task':'✏ Edit Task'}</h2>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group full">
                  <label className="form-label">Task Title *</label>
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
                  <label className="form-label">Assigned To *</label>
                  <input className="form-input" required value={form.assignedTo} onChange={e=>setForm({...form,assignedTo:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Due Date</label>
                  <input type="date" className="form-input" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    {TASK_STATUSES.map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-select" value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>
                    {PRIORITIES.map(p=><option key={p}>{p}</option>)}
                  </select>
                </div>
                <div className="form-group full">
                  <label className="form-label">Completion % ({form.completionPercentage}%)</label>
                  <input type="range" min="0" max="100" step="5"
                    style={{width:'100%',accentColor:'var(--accent)'}}
                    value={form.completionPercentage}
                    onChange={e=>setForm({...form,completionPercentage:Number(e.target.value)})} />
                  <div className="progress-track" style={{marginTop:6}}>
                    <div className="progress-fill" style={{width:`${form.completionPercentage}%`, background: pctColor(form.completionPercentage)}} />
                  </div>
                </div>
                <div className="form-group full">
                  <label className="form-label">Description</label>
                  <textarea className="form-textarea" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-cancel" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{modal==='add'?'Add Task':'Save Changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
