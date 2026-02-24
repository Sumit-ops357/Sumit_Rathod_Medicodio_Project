import { useEffect, useState } from 'react';
import { getDocuments, createDocument, updateDocument, deleteDocument, getCases } from '../api/api';

const DOC_TYPES     = ['Contract','Motion','Evidence','Affidavit','Court Order'];
const DOC_STATUSES  = ['Pending','Reviewed','Approved','Rejected'];
const STATUS_MAP    = { Pending:'pending', Reviewed:'reviewed', Approved:'approved', Rejected:'rejected' };
const EMPTY = { caseId:'', caseNumber:'', title:'', type:'Contract', status:'Pending', uploadedBy:'', fileSize:'' };

export default function DocumentsPage() {
  const [docs, setDocs]         = useState([]);
  const [cases, setCasesData]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [filterStatus, setFS]   = useState('');
  const [filterType, setFT]     = useState('');
  const [modal, setModal]       = useState(null);
  const [form, setForm]         = useState(EMPTY);
  const [editId, setEditId]     = useState(null);

  const fetchDocs  = async () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (filterStatus) params.status = filterStatus;
    if (filterType)   params.type   = filterType;
    const res = await getDocuments(params);
    setDocs(res.data);
    setLoading(false);
  };

  useEffect(() => {
    getCases().then(r => setCasesData(r.data));
  }, []);

  useEffect(() => { fetchDocs(); }, [search, filterStatus, filterType]);

  const openAdd  = () => { setForm(EMPTY); setEditId(null); setModal('add'); };
  const openEdit = (d) => { setForm({ ...d, caseId: d.caseId?._id || d.caseId || '' }); setEditId(d._id); setModal('edit'); };
  const closeModal = () => setModal(null);

  const handleCaseChange = (id) => {
    const c = cases.find(x => x._id === id);
    setForm(f => ({ ...f, caseId: id, caseNumber: c?.caseNumber || '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (modal === 'add') await createDocument(form);
    else await updateDocument(editId, form);
    closeModal(); fetchDocs();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this document?')) return;
    await deleteDocument(id); fetchDocs();
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">📄 Documents</h1>
          <p className="page-subtitle">Manage legal documents across all cases</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Document</button>
      </div>

      <div className="actions-row">
        <input className="search-input" placeholder="🔍 Search documents…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="filter-select" value={filterStatus} onChange={e => setFS(e.target.value)}>
          <option value="">All Statuses</option>
          {DOC_STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="filter-select" value={filterType} onChange={e => setFT(e.target.value)}>
          <option value="">All Types</option>
          {DOC_TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
        <div className="ml-auto" style={{color:'var(--text-muted)',fontSize:13}}>{docs.length} document{docs.length!==1?'s':''}</div>
      </div>

      <div className="glass-card">
        {loading ? (
          <div className="loading-msg">Loading documents…</div>
        ) : docs.length === 0 ? (
          <div className="empty-msg"><div className="empty-icon">📄</div>No documents found</div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Title</th><th>Type</th><th>Status</th><th>Case #</th><th>Uploaded By</th><th>Upload Date</th><th>Size</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {docs.map(d => (
                  <tr key={d._id}>
                    <td style={{fontWeight:500}}>{d.title}</td>
                    <td><span className="badge badge-upcoming">{d.type}</span></td>
                    <td><span className={`badge badge-${STATUS_MAP[d.status]}`}>{d.status}</span></td>
                    <td style={{color:'var(--accent-light)',fontWeight:600}}>{d.caseNumber || d.caseId?.caseNumber || '—'}</td>
                    <td>{d.uploadedBy}</td>
                    <td style={{color:'var(--text-muted)',fontSize:12}}>{new Date(d.uploadDate).toLocaleDateString()}</td>
                    <td style={{color:'var(--text-muted)',fontSize:12}}>{d.fileSize || '—'}</td>
                    <td>
                      <div className="table-actions">
                        <button className="btn btn-edit btn-sm" onClick={() => openEdit(d)}>✏</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(d._id)}>🗑</button>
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
              <h2 className="modal-title">{modal==='add'?'➕ Add Document':'✏ Edit Document'}</h2>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group full">
                  <label className="form-label">Document Title *</label>
                  <input className="form-input" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select className="form-select" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                    {DOC_TYPES.map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    {DOC_STATUSES.map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group full">
                  <label className="form-label">Linked Case *</label>
                  <select className="form-select" required value={form.caseId} onChange={e=>handleCaseChange(e.target.value)}>
                    <option value="">Select a case…</option>
                    {cases.map(c=><option key={c._id} value={c._id}>{c.caseNumber} – {c.title}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Uploaded By *</label>
                  <input className="form-input" required value={form.uploadedBy} onChange={e=>setForm({...form,uploadedBy:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">File Size</label>
                  <input className="form-input" value={form.fileSize} placeholder="e.g. 2.3 MB" onChange={e=>setForm({...form,fileSize:e.target.value})} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-cancel" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{modal==='add'?'Add Document':'Save Changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
