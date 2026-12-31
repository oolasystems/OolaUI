import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../../../../app/route-paths';

type Shell = { name: string; description: string; layout: string; category: string; builtIn: boolean; regions: string[] };
const shells: Shell[] = [
  { name: 'Admin Shell – Classic', description: 'A full-featured admin shell with top header, left navigation, content area and optional footer.', layout: 'Header + Left Sidebar', category: 'Admin', builtIn: true, regions: ['Header','Left Sidebar','Content Area','Footer'] },
  { name: 'Header + Left Sidebar', description: 'A familiar application shell for ERP, CRM and internal tools.', layout: 'Left Sidebar', category: 'ERP', builtIn: true, regions: ['Header','Left Sidebar','Content Area','Footer'] },
  { name: 'Header + Right Sidebar', description: 'A workspace with contextual tools and filters on the right.', layout: 'Right Sidebar', category: 'Dashboard', builtIn: true, regions: ['Header','Content Area','Right Sidebar','Footer'] },
  { name: 'Header + Footer', description: 'A clean focused layout for public sites and simple applications.', layout: 'No Sidebar', category: 'Portal', builtIn: true, regions: ['Header','Content Area','Footer'] },
  { name: 'Compact Sidebar Shell', description: 'A compact navigation shell for data-dense applications.', layout: 'Compact', category: 'Admin', builtIn: true, regions: ['Header','Left Sidebar','Content Area'] },
  { name: 'Marketing / Public Shell', description: 'A public-facing layout with a spacious content canvas.', layout: 'No Sidebar', category: 'Portal', builtIn: true, regions: ['Header','Content Area','Footer'] },
];

export default function ApplicationShellLibraryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(shells[0]);
  const [view, setView] = useState<'grid'|'list'>('grid');
  const [notice, setNotice] = useState('');
  const filtered = useMemo(() => shells.filter(shell => (category === 'All' || shell.category === category) && `${shell.name} ${shell.description} ${shell.layout}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  return <div className="shell-admin-page">
    <div className="shell-admin-breadcrumb">⌂ › Application Shells › Shell Library</div>
    <div className="shell-admin-heading"><div><h1>Application Shell Library</h1><p>Manage reusable application shells available to Oola UI Studio projects.</p></div><div><button className="btn" type="button" onClick={() => setNotice('Custom shell creation will be enabled with the shell-management API.')}>＋ Create Custom Shell</button><button className="btn btn-primary" type="button" onClick={() => setNotice('Shell import requires a supported shell package.')}>⇧ Import Shell</button></div></div>
    {notice && <div className="project-alert" role="status">{notice}<button type="button" onClick={() => setNotice('')}>Dismiss</button></div>}
    <div className="shell-admin-filters"><input value={query} onChange={event => setQuery(event.target.value)} placeholder="⌕ Search shells by name, layout or keyword…" aria-label="Search shells"/><select value={category} onChange={event => setCategory(event.target.value)} aria-label="Filter shell category"><option>All</option><option>Admin</option><option>ERP</option><option>Portal</option><option>Dashboard</option></select><select aria-label="Filter layout"><option>All Layouts</option><option>Left Sidebar</option><option>Right Sidebar</option><option>No Sidebar</option></select><select aria-label="Filter device"><option>Responsive</option><option>Desktop</option><option>Tablet</option><option>Mobile</option></select><button className="btn" type="button" onClick={() => {setQuery('');setCategory('All');}}>↻ Reset</button></div>
    <div className="shell-admin-tabs"><span className="active">All Shells ({shells.length})</span><span>Header (6)</span><span>Footer (4)</span><span>Left Sidebar (4)</span><span>Right Sidebar (2)</span><span>Built-in ({shells.filter(item => item.builtIn).length})</span></div>
    <div className="shell-admin-layout"><section><div className="shell-admin-list-heading"><h2>Application Shell Templates</h2><div><label>Sort by <select><option>Popularity</option><option>Name</option></select></label><button className={view==='grid'?'active':''} onClick={() => setView('grid')} type="button" aria-label="Grid view">▦</button><button className={view==='list'?'active':''} onClick={() => setView('list')} type="button" aria-label="List view">☷</button></div></div><div className={`shell-admin-cards ${view}`}>{filtered.map(shell => <button className={`shell-admin-card ${selected.name===shell.name?'selected':''}`} key={shell.name} type="button" onClick={() => setSelected(shell)}><div className={`shell-admin-art ${shell.layout.toLowerCase().replaceAll(' ','-')}`}><i/><div><b/><b/><b/></div><em/></div><strong>{shell.name}</strong><span className="shell-tags"><small>{shell.builtIn?'Built-in':'Custom'}</small><small>Responsive</small></span><p>{shell.description}</p></button>)}</div>{filtered.length===0 && <div className="panel project-empty">No shell templates match your search.</div>}</section>
      <aside className="shell-admin-detail panel"><h2>{selected.name}</h2><div className="shell-admin-art large"><i/><div><b/><b/><b/></div><em/></div><div className="shell-tags"><small>Built-in</small><small>Responsive</small></div><p>{selected.description}</p><h3>Layout Structure</h3><ul>{selected.regions.map(region => <li key={region}>✓ {region}</li>)}</ul><h3>Variants</h3><div className="shell-variants"><button className="active" type="button">Default</button><button type="button">Brand</button><button type="button">Compact</button><button type="button">Dark</button></div><Link className="btn" to={ROUTE_PATHS.studio.projects}>Back to Projects</Link></aside>
    </div>
    <p className="shell-admin-footnote">Platform administration view. Built-in shell definitions are presented as a catalogue; publishing, importing and editing shared shell records require the platform shell-management API.</p>
  </div>;
}
