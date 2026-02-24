import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getCases, getTasks, getDocuments, getDeadlines } from '../api/api';

const PIE_COLORS   = ['#10b981','#f59e0b','#64748b','#8b5cf6','#f43f5e'];
const TYPE_COLORS  = ['#8b5cf6','#06b6d4','#10b981','#f59e0b','#f43f5e'];
const STATUS_ORDER = ['Active','Pending','Closed','Won','Lost'];
const TYPE_ORDER   = ['Criminal','Civil','Corporate','Family','Immigration'];

const TooltipBox = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:'#0f1629', border:'1px solid rgba(139,92,246,0.3)', borderRadius:10, padding:'8px 16px', fontSize:13, boxShadow:'0 8px 24px rgba(0,0,0,0.5)' }}>
      <span style={{ color: payload[0].payload?.fill || '#a78bfa', fontWeight:700 }}>
        {payload[0].name || payload[0].dataKey}: {payload[0].value}
      </span>
    </div>
  );
};

const StatusBadge = ({ s }) => {
  const map = { Active:'active',Pending:'pending',Closed:'closed',Won:'won',Lost:'lost' };
  return <span className={`badge badge-${map[s]||'pending'}`}>{s}</span>;
};
const DLBadge = ({ s }) => {
  const map = { 'Upcoming':'upcoming','Due Soon':'duesoon','Overdue':'overdue','Completed':'completed' };
  return <span className={`badge badge-${map[s]||'upcoming'}`}>{s}</span>;
};

export default function DashboardPage() {
  const [cases, setCases]         = useState([]);
  const [tasks, setTasks]         = useState([]);
  const [docs, setDocs]           = useState([]);
  const [deadlines, setDeadlines] = useState([]);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    Promise.all([getCases(), getTasks(), getDocuments(), getDeadlines()])
      .then(([c, t, d, dl]) => { setCases(c.data); setTasks(t.data); setDocs(d.data); setDeadlines(dl.data); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="page">
      <div className="loading-msg">
        <div className="loading-spinner" />
        Loading dashboard…
      </div>
    </div>
  );

  const statusData = STATUS_ORDER.map((s, i) => ({ name: s, value: cases.filter(c => c.status === s).length, fill: PIE_COLORS[i] })).filter(d => d.value > 0);
  const typeData   = TYPE_ORDER.map((t, i) => ({ name: t, Cases: cases.filter(c => c.type === t).length, fill: TYPE_COLORS[i] }));
  const taskPie    = [
    { name:'Todo',        value: tasks.filter(t=>t.status==='Todo').length,        fill:'#64748b' },
    { name:'In Progress', value: tasks.filter(t=>t.status==='In Progress').length,  fill:'#f59e0b' },
    { name:'Completed',   value: tasks.filter(t=>t.status==='Completed').length,    fill:'#10b981' },
  ].filter(d=>d.value>0);
  const docBar = [
    { name:'Pending',  value: docs.filter(d=>d.status==='Pending').length,  fill:'#f59e0b' },
    { name:'Reviewed', value: docs.filter(d=>d.status==='Reviewed').length, fill:'#06b6d4' },
    { name:'Approved', value: docs.filter(d=>d.status==='Approved').length, fill:'#10b981' },
    { name:'Rejected', value: docs.filter(d=>d.status==='Rejected').length, fill:'#f43f5e' },
  ];

  const activeCases = cases.filter(c=>c.status==='Active').length;
  const openTasks   = tasks.filter(t=>t.status!=='Completed').length;
  const pendingDocs = docs.filter(d=>d.status==='Pending').length;
  const urgentDL    = deadlines.filter(d=>d.status==='Due Soon'||d.status==='Overdue').length;

  const stats = [
    { icon:'⚖', label:'Active Cases',      value:activeCases,   footer:`${cases.length} total cases`,                       footerCls:'info',   accent:'violet', iconCls:'violet' },
    { icon:'✓', label:'Open Tasks',         value:openTasks,     footer:`${tasks.filter(t=>t.status==='In Progress').length} in progress`, footerCls:'warn',   accent:'amber',  iconCls:'amber' },
    { icon:'📄', label:'Pending Documents', value:pendingDocs,   footer:'awaiting review',                                    footerCls:'warn',   accent:'cyan',   iconCls:'cyan' },
    { icon:'⏰', label:'Urgent Deadlines',  value:urgentDL,      footer:'due within 7 days',                                  footerCls:'danger', accent:'rose',   iconCls:'rose' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title-wrap">
          <h1 className="page-title">⊞ Dashboard</h1>
          <p className="page-subtitle">Welcome back, Sarah — here's your case overview</p>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ background:'rgba(16,185,129,0.1)', border:'1px solid rgba(16,185,129,0.25)', color:'#34d399', padding:'6px 16px', borderRadius:999, fontSize:12, fontWeight:700 }}>
            ● Live
          </div>
          <div style={{ color:'var(--text-muted)', fontSize:12 }}>
            {new Date().toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className={`stat-accent stat-accent-${s.accent}`} />
            <div className="stat-top">
              <div className={`stat-icon-wrap stat-icon-${s.iconCls}`}>{s.icon}</div>
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-footer ${s.footerCls}`}>
              {s.footerCls==='up'?'↑':s.footerCls==='danger'?'⚠':s.footerCls==='warn'?'◉':'→'} {s.footer}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">📊 Case Status Distribution</div>
            <span className="chart-badge">{cases.length} total</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} paddingAngle={3}
                label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false}>
                {statusData.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Pie>
              <Tooltip content={<TooltipBox />} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{color:'#94a3b8',fontSize:12}}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">📈 Cases by Practice Area</div>
            <span className="chart-badge">5 types</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={typeData} margin={{ top:4, right:4, left:-24, bottom:0 }}>
              <XAxis dataKey="name" tick={{ fill:'#475569', fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:'#475569', fontSize:11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<TooltipBox />} />
              <Bar dataKey="Cases" radius={[6,6,0,0]} maxBarSize={40}>
                {typeData.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">✅ Task Completion</div>
            <span className="chart-badge">{tasks.length} tasks</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={taskPie} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={4}>
                {taskPie.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Pie>
              <Tooltip content={<TooltipBox />} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{color:'#94a3b8',fontSize:12}}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">📋 Document Status</div>
            <span className="chart-badge">{docs.length} docs</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={docBar} margin={{ top:4, right:4, left:-24, bottom:0 }}>
              <XAxis dataKey="name" tick={{ fill:'#475569', fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:'#475569', fontSize:11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<TooltipBox />} />
              <Bar dataKey="value" radius={[6,6,0,0]} maxBarSize={40}>
                {docBar.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom tables */}
      <div className="charts-grid">
        <div className="glass-card" style={{padding:22}}>
          <div className="section-header">
            <div className="section-title">Recent Cases</div>
            <Link to="/cases" className="section-link">View all →</Link>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Case #</th><th>Client</th><th>Type</th><th>Status</th></tr></thead>
              <tbody>
                {cases.slice(0,5).map(c => (
                  <tr key={c._id}>
                    <td style={{color:'var(--violet-light)',fontWeight:700}}>{c.caseNumber}</td>
                    <td>{c.clientName}</td>
                    <td><span className="badge badge-type">{c.type}</span></td>
                    <td><StatusBadge s={c.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card" style={{padding:22}}>
          <div className="section-header">
            <div className="section-title">Upcoming Deadlines</div>
            <Link to="/deadlines" className="section-link">View all →</Link>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Title</th><th>Type</th><th>Due</th><th>Status</th></tr></thead>
              <tbody>
                {deadlines.slice(0,5).map(d => (
                  <tr key={d._id}>
                    <td style={{fontWeight:500,maxWidth:140}}>{d.title}</td>
                    <td><span className="badge badge-type">{d.type}</span></td>
                    <td style={{color:'var(--text-muted)',fontSize:12}}>{new Date(d.dueDate).toLocaleDateString()}</td>
                    <td><DLBadge s={d.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
