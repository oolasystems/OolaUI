import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '../../../../app/route-paths';
import { projectService } from '../../../../shared/services/project-service';
import type { CreateProjectInput, Project, ProjectType } from '../../../../shared/types/project';

const stacks = ['React + Vite', 'TypeScript', 'Oola UI', 'Tailwind CSS', 'Axios', 'React Router', 'TanStack Query', 'Chart.js', 'Formik + Yup', 'i18n', 'PWA'];
const templates = [
  { id: 'left', name: 'Header, Footer, Content, Left Sidebar', detail: 'Ideal for admin, ERP and portal applications.', regions: ['header', 'left_sidebar', 'content', 'footer'] },
  { id: 'right', name: 'Header, Footer, Content, Right Sidebar', detail: 'For secondary tools, filters and contextual panels.', regions: ['header', 'content', 'right_sidebar', 'footer'] },
  { id: 'simple', name: 'Header, Footer, Content', detail: 'A clean layout for public sites and focused applications.', regions: ['header', 'content', 'footer'] },
];
const stepLabels = ['Project settings', 'Visual template', 'Template customization', 'Review & save'];
const regionLabels = { header: 'Header', left_sidebar: 'Left Sidebar', content: 'Content', right_sidebar: 'Right Sidebar', footer: 'Footer' } as const;
type ShellRegion = keyof typeof regionLabels;

export default function ProjectWizardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const plannerState = location.state as { description?: string; name?: string; projectType?: ProjectType; language?: string; framework?: string; stack?: string[] } | null;
  const { projectId } = useParams();
  const isEditing = Boolean(projectId);
  const [loadingProject, setLoadingProject] = useState(isEditing);
  const [step, setStep] = useState(1);
  const [name, setName] = useState(plannerState?.name ?? '');
  const [description, setDescription] = useState(plannerState?.description ?? '');
  const [projectType, setProjectType] = useState<ProjectType>(plannerState?.projectType ?? 'web');
  const [language, setLanguage] = useState(plannerState?.language ?? 'TypeScript');
  const [framework, setFramework] = useState(plannerState?.framework ?? 'React + Vite');
  const [stack, setStack] = useState(plannerState?.stack ?? ['React + Vite', 'TypeScript', 'Oola UI']);
  const [template, setTemplate] = useState('left');
  const [shellLayout, setShellLayout] = useState<NonNullable<Project['shell_layout']>>({ regions: templates[0].regions });
  const [sidebarMode, setSidebarMode] = useState('expanded');
  const [containerWidth, setContainerWidth] = useState('fluid');
  const [contentPadding, setContentPadding] = useState('24');
  const [showBreadcrumbs, setShowBreadcrumbs] = useState(true);
  const [showPageTitle, setShowPageTitle] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const folderName = useMemo(() => name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'new-project', [name]);

  useEffect(() => {
    if (!projectId) return;

    let cancelled = false;
    async function loadProject() {
      try {
        const result = await projectService.get(Number(projectId));
        if (cancelled) return;
        const project = result.data;
        setName(project.name);
        setDescription(project.description ?? '');
        setProjectType(project.project_type);
        setLanguage(project.language);
        setFramework(project.framework);
        setStack(project.tech_stack ?? []);

        const savedShell = project.shell_layout ?? { regions: templates[0].regions };
        setShellLayout(savedShell);
        setSidebarMode(savedShell.sidebar_mode ?? 'expanded');
        setContainerWidth(savedShell.container_width ?? 'fluid');
        setContentPadding(String(savedShell.content_padding ?? 24));
        setShowBreadcrumbs(savedShell.show_breadcrumbs ?? true);
        setShowPageTitle(savedShell.show_page_title ?? true);
        const regions = savedShell.regions ?? [];
        if (regions.includes('right_sidebar')) setTemplate('right');
        else if (!regions.includes('left_sidebar')) setTemplate('simple');
        else setTemplate('left');
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Unable to load project details.');
      } finally {
        if (!cancelled) setLoadingProject(false);
      }
    }

    void loadProject();
    return () => { cancelled = true; };
  }, [projectId]);

  function toggleStack(item: string) {
    setStack(current => current.includes(item) ? current.filter(value => value !== item) : [...current, item]);
  }

  function selectTemplate(templateId: string) {
    setTemplate(templateId);
    const selected = templates.find(item => item.id === templateId);
    if (selected) setShellLayout(current => ({ ...current, regions: selected.regions }));
  }

  function toggleRegion(region: ShellRegion) {
    if (region === 'content') return;
    setShellLayout(current => ({ ...current, regions: current.regions.includes(region) ? current.regions.filter(item => item !== region) : [...current.regions, region] }));
  }

  async function saveProject() {
    setSaving(true);
    setError('');
    try {
      const input: CreateProjectInput = {
        name: name.trim(),
        description,
        project_type: projectType,
        language,
        framework,
        tech_stack: stack,
        shell_layout: { ...shellLayout, sidebar_mode: sidebarMode, container_width: containerWidth, content_padding: Number(contentPadding), show_breadcrumbs: showBreadcrumbs, show_page_title: showPageTitle },
      };

      if (projectId) {
        await projectService.update(Number(projectId), input);
        navigate(ROUTE_PATHS.studio.projects);
      } else {
        const result = await projectService.create(input);
        navigate(ROUTE_PATHS.studio.projectTemplate(result.data.id));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : isEditing ? 'Unable to save project changes.' : 'Unable to create project.');
    } finally {
      setSaving(false);
    }
  }

  if (loadingProject) return <section className="panel project-empty">Loading project details…</section>;

  return <>
    <div className="page-head">
      <div>
        <div className="eyebrow">{isEditing ? `Edit project · Step ${step} of 3` : `Project setup · Step ${step} of 3`}</div>
        <h1>{isEditing ? 'Edit Project' : 'Create a New Project'}</h1>
        <p className="lead">{isEditing ? 'Review and update every stage of your project configuration. Your existing workspace and saved pages will be preserved.' : 'Plan, configure and create a new application workspace.'}</p>
      </div>
      <Link className="btn" to={ROUTE_PATHS.studio.projects}>Cancel</Link>
    </div>

    <div className="project-steps" aria-label="Project setup steps">
      {stepLabels.slice(0, isEditing ? 4 : 3).map((label, index) => <button
        type="button"
        key={label}
        className={step === index + 1 ? 'active' : step > index + 1 ? 'complete' : ''}
        aria-current={step === index + 1 ? 'step' : undefined}
        onClick={() => setStep(index + 1)}
      ><b>{step > index + 1 ? '✓' : index + 1}</b>{label}</button>)}
    </div>

    {error && <div className="project-alert" role="alert">{error}</div>}

    {step === 1 && <section className="panel project-wizard-panel">
      <div className="project-section-heading"><span>01</span><div><h2>Project settings</h2><p>Choose the application type, language, framework and commonly used technologies.</p></div></div>
      <div className="field"><span>Project name *</span><input value={name} onChange={event => setName(event.target.value)} placeholder="e.g. Employee Management App" maxLength={120}/></div>
      <div className="field"><span>Application description</span><textarea value={description} onChange={event => setDescription(event.target.value)} placeholder="Briefly describe the purpose and main features of your application." maxLength={2000}/></div>
      <div className="form-row">
        <label className="field"><span>Language</span><select value={language} onChange={event => setLanguage(event.target.value)}><option>TypeScript</option><option>JavaScript</option><option>C#</option><option>PHP</option><option>Python</option><option>Java</option></select></label>
        <label className="field"><span>Framework</span><select value={framework} onChange={event => setFramework(event.target.value)}><option>React + Vite</option><option>React Native + Expo</option><option>Angular</option><option>Vue + Vite</option><option>Laravel</option><option>.NET 10</option></select></label>
      </div>
      <div className="field"><span>Project type *</span><div className="project-type-options">{([['web','▣','Web Application'],['mobile','▯','Mobile Application'],['windows','▦','Windows Application']] as const).map(([value,icon,label])=><button type="button" key={value} className={projectType === value ? 'selected' : ''} aria-pressed={projectType === value} onClick={() => setProjectType(value)}><b>{icon}</b>{label}</button>)}</div></div>
      <div className="field"><span>Technology stack</span><div className="project-stack-options">{stacks.map(item=><label key={item} className={stack.includes(item) ? 'selected' : ''}><input type="checkbox" checked={stack.includes(item)} onChange={() => toggleStack(item)}/>{item}</label>)}</div></div>
      <div className="project-wizard-actions"><span className="muted small">You can change these settings later.</span><button className="btn btn-primary" type="button" disabled={!name.trim()} onClick={() => setStep(2)}>Next: Select template →</button></div>
    </section>}

    {step === 2 && <section className="panel project-wizard-panel">
      <div className="project-section-heading"><span>02</span><div><h2>Select a visual template</h2><p>Choose a starting application shell. You can customize shared regions later.</p></div></div>
      <div className="project-template-options">{templates.map(item=><button type="button" key={item.id} className={template === item.id ? 'selected' : ''} aria-pressed={template === item.id} onClick={() => selectTemplate(item.id)}><div className={`project-template-art ${item.id}`}><div className="art-header">Header</div><div className="art-middle">{item.id === 'left' && <i>Sidebar</i>}<b>Content</b>{item.id === 'right' && <i>Sidebar</i>}</div><div className="art-footer">Footer</div></div><strong>{item.name}</strong><small>{item.detail}</small><span>{template === item.id ? '✓ Selected' : 'Select template'}</span></button>)}</div>
      <div className="project-wizard-actions"><button className="btn" type="button" onClick={() => setStep(1)}>← Back</button><button className="btn btn-primary" type="button" onClick={() => setStep(3)}>Next: Review →</button></div>
    </section>}

    {isEditing && step === 3 && <section className="panel project-wizard-panel">
      <div className="project-section-heading"><span>03</span><div><h2>Customize application shell</h2><p>Configure the Header, Footer, Sidebars and Content area. Review the changes in the live preview before saving.</p></div></div>
      <div className="shell-customizer-grid">
        <section className="panel shell-preview-panel">
          <div className="shell-preview-heading"><div><h2>Live application preview</h2><p className="muted small">Your shell changes are reflected here immediately.</p></div><span className="pill">Desktop · 1440 × 900</span></div>
          <div className={`shell-live-preview sidebar-${sidebarMode} width-${containerWidth}`} style={{ '--shell-padding': `${contentPadding}px` } as CSSProperties}>
            {shellLayout.regions.includes('header') && <div className="shell-preview-header"><b>oola ui</b><span>Dashboard Employees Reports</span><span>◉ ◌</span></div>}
            <div className="shell-preview-body">
              {shellLayout.regions.includes('left_sidebar') && <div className="shell-preview-sidebar"><b>Navigation</b><span>⌂ Dashboard</span><span>♙ Employees</span><span>▦ Departments</span><span>▤ Reports</span></div>}
              <main className="shell-preview-content">{showBreadcrumbs && <small>Home › {name || 'Project'}</small>}{showPageTitle && <h3>Page title</h3>}<div className="shell-preview-placeholder"><b>Content Area</b><span>Design your pages with reusable components.</span><div><i/><i/><i/></div></div></main>
              {shellLayout.regions.includes('right_sidebar') && <div className="shell-preview-right"><b>Properties</b><i/><i/><i/></div>}
            </div>
            {shellLayout.regions.includes('footer') && <div className="shell-preview-footer">© 2027 Oola Systems. All rights reserved.</div>}
          </div>
        </section>
        <aside className="panel shell-settings"><h2>Customize Application Shell</h2><h3>Shell Components</h3>
          {(Object.keys(regionLabels) as ShellRegion[]).map(region => <label className="shell-toggle" key={region}><span>{regionLabels[region]}</span><input type="checkbox" checked={shellLayout.regions.includes(region)} disabled={region === 'content'} onChange={() => toggleRegion(region)}/></label>)}
          <h3>Layout Options</h3><label className="field"><span>Sidebar mode</span><select value={sidebarMode} onChange={event => setSidebarMode(event.target.value)}><option value="expanded">Expanded</option><option value="collapsed">Collapsed</option><option value="rail">Rail</option></select></label>
          <label className="field"><span>Container width</span><select value={containerWidth} onChange={event => setContainerWidth(event.target.value)}><option value="fluid">Fluid (Full Width)</option><option value="wide">Wide</option><option value="contained">Contained</option></select></label>
          <label className="field"><span>Content padding</span><select value={contentPadding} onChange={event => setContentPadding(event.target.value)}><option value="16">Small (16 px)</option><option value="24">Medium (24 px)</option><option value="32">Large (32 px)</option></select></label>
          <label className="shell-toggle"><span>Show breadcrumbs</span><input type="checkbox" checked={showBreadcrumbs} onChange={event => setShowBreadcrumbs(event.target.checked)}/></label><label className="shell-toggle"><span>Show page title area</span><input type="checkbox" checked={showPageTitle} onChange={event => setShowPageTitle(event.target.checked)}/></label>
        </aside>
      </div>
      <div className="project-wizard-actions"><button className="btn" type="button" onClick={() => setStep(2)}>← Back</button><button className="btn btn-primary" type="button" onClick={() => setStep(4)}>Next: Review →</button></div>
    </section>}

    {step === (isEditing ? 4 : 3) && <section className="panel project-wizard-panel">
      <div className="project-section-heading"><span>{isEditing ? '04' : '03'}</span><div><h2>Review project changes</h2><p>Confirm the updated configuration before saving. Your existing workspace and saved pages will be preserved.</p></div></div>
      <div className="project-review-grid">
        <div><small>PROJECT NAME</small><strong>{name}</strong></div>
        <div><small>PROJECT TYPE</small><strong>{projectType} application</strong></div>
        <div><small>LANGUAGE</small><strong>{language}</strong></div>
        <div><small>FRAMEWORK</small><strong>{framework}</strong></div>
        <div className="wide"><small>APPLICATION DESCRIPTION</small><strong>{description || 'No description provided.'}</strong></div>
        <div className="wide"><small>TECHNOLOGY STACK</small><div className="project-stack">{stack.length ? stack.map(item=><span key={item}>{item}</span>) : <span>None selected</span>}</div></div>
        <div className="wide"><small>VISUAL TEMPLATE & SHELL CUSTOMIZATION</small><strong>{templates.find(item => item.id === template)?.name}</strong><p className="muted small">Regions: {shellLayout.regions.join(', ')}</p><p className="muted small">Sidebar: {sidebarMode}; Container: {containerWidth}; Padding: {contentPadding}px; Breadcrumbs: {showBreadcrumbs ? 'On' : 'Off'}; Page title: {showPageTitle ? 'On' : 'Off'}</p></div>
        <div className="wide"><small>SERVER WORKSPACE</small><strong>{isEditing ? 'Existing workspace will be preserved' : `Private OolaUI workspace / ${folderName}`}</strong><p className="muted small">{isEditing ? 'Saving these changes will update this project without creating a new workspace or deleting saved pages.' : 'The server assigns a secure unique workspace location when the project is created. No local Windows folder is required in this phase.'}</p></div>
      </div>
      <div className="project-wizard-actions"><button className="btn" type="button" onClick={() => setStep(isEditing ? 3 : 2)}>← Back</button><button className="btn btn-primary" type="button" disabled={saving || !name.trim()} onClick={() => void saveProject()}>{saving ? (isEditing ? 'Saving changes…' : 'Creating workspace…') : (isEditing ? 'Save Changes' : 'Create project and workspace →')}</button></div>
    </section>}
  </>;
}
