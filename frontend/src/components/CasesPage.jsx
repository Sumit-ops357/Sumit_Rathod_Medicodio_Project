import { useEffect, useState } from 'react';
import { getCases, createCase, updateCase, deleteCase } from '../api/api';

const CASE_TYPES     = ['Criminal','Civil','Corporate','Family','Immigration'];
const CASE_STATUSES  = ['Active','Pending','Closed','Won','Lost'];
const PRIORITIES     = ['High','Medium','Low'];
const STATUS_BADGE   = { Active:'active',Pending:'pending',Closed:'closed',Won:'won',Lost:'lost' };
const PRIORITY_BADGE = { High:'high',Medium:'medium',Low:'low' };

const EMPTY = { caseNumber:'', title:'', clientName:'', type:'Criminal', status:'Pending', priority:'Medium', assignedAttorney:'', filingDate:'', hearingDate:'', description:'' };

export default function CasesPage() {
  const [cases, setCases]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType]     = useState('');
  const [modal, setModal]         = useState(null); // null | 'add' | 'edit'
  const [form, setForm]           = useState(EMPTY);
  const [editId, setEditId]       = useState(null);

  const fetch = async () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (filterStatus) params.status = filterStatus;
    if (filterType)   params.type   = filterType;
    const res = await getCases(params);
    setCases(res.data);
    setLoading(false);
  };

  useEffect(() => { fetch(); }, [search, filterStatus, filterType]);

  const openAdd  = () => { setForm(EMPTY); setEditId(null); setModal('add'); };
  const openEdit = (c) => {
    setForm({ ...c, filingDate: c.filingDate?.slice(0,10)||'', hearingDate: c.hearingDate?.slice(0,10)||'' });
    setEditId(c._id); setModal('edit');
  };
  const closeModal = () => setModal(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (modal === 'add') await createCase(form);
    else await updateCase(editId, form);
    closeModal(); fetch();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this case?')) return;
    await deleteCase(id); fetch();
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">⚖ Cases</h1>
          <p className="page-subtitle">Manage all legal cases</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Case</button>
      </div>

      <div className="actions-row">
        <input className="search-input" placeholder="🔍 Search cases…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="">All Statuses</option>
          {CASE_STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="filter-select" value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="">All Types</option>
          {CASE_TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
        <div className="ml-auto" style={{color:'var(--text-muted)',fontSize:13}}>{cases.length} case{cases.length!==1?'s':''}</div>
      </div>

      <div className="glass-card">
        {loading ? (
          <div className="loading-msg">Loading cases…</div>
        ) : cases.length === 0 ? (
          <div className="empty-msg"><div className="empty-icon">⚖</div>No cases found</div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Case #</th><th>Title</th><th>Client</th><th>Type</th>
                  <th>Status</th><th>Priority</th><th>Attorney</th><th>Hearing</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cases.map(c => (
                  <tr key={c._id}>
                    <td style={{color:'var(--accent-light)',fontWeight:600,whiteSpace:'nowrap'}}>{c.caseNumber}</td>
                    <td style={{maxWidth:160}}>{c.title}</td>
                    <td>{c.clientName}</td>
                    <td><span className="badge badge-upcoming">{c.type}</span></td>
                    <td><span className={`badge badge-${STATUS_BADGE[c.status]}`}>{c.status}</span></td>
                    <td><span className={`badge badge-${PRIORITY_BADGE[c.priority]}`}>{c.priority}</span></td>
                    <td style={{whiteSpace:'nowrap'}}>{c.assignedAttorney}</td>
                    <td style={{color:'var(--text-muted)',fontSize:12,whiteSpace:'nowrap'}}>
                      {c.hearingDate ? new Date(c.hearingDate).toLocaleDateString() : '—'}
                    </td>
                    <td>
                      <div className="table-actions">
                        <button className="btn btn-edit btn-sm" onClick={() => openEdit(c)}>✏</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c._id)}>🗑</button>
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
              <h2 className="modal-title">{modal==='add'?'➕ Add New Case':'✏ Edit Case'}</h2>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Case Number *</label>
                  <input className="form-input" required value={form.caseNumber} onChange={e=>setForm({...form,caseNumber:e.target.value})} placeholder="CASE-2024-001" />
                </div>
                <div className="form-group">
                  <label className="form-label">Client Name *</label>
                  <input className="form-input" required value={form.clientName} onChange={e=>setForm({...form,clientName:e.target.value})} />
                </div>
                <div className="form-group full">
                  <label className="form-label">Case Title *</label>
                  <input className="form-input" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select className="form-select" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                    {CASE_TYPES.map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    {CASE_STATUSES.map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-select" value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>
                    {PRIORITIES.map(p=><option key={p}>{p}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Assigned Attorney *</label>
                  <input className="form-input" required value={form.assignedAttorney} onChange={e=>setForm({...form,assignedAttorney:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Filing Date</label>
                  <input type="date" className="form-input" value={form.filingDate} onChange={e=>setForm({...form,filingDate:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Hearing Date</label>
                  <input type="date" className="form-input" value={form.hearingDate} onChange={e=>setForm({...form,hearingDate:e.target.value})} />
                </div>
                <div className="form-group full">
                  <label className="form-label">Description</label>
                  <textarea className="form-textarea" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-cancel" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{modal==='add'?'Create Case':'Save Changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
