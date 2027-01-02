import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '../../../../app/route-paths';
import { projectService } from '../../../../shared/services/project-service';
import type { Project } from '../../../../shared/types/project';
import type { Page } from '../../../../shared/types/page';

export default function ProjectWorkspacePage() {
  const { projectId } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!projectId || !/^\d+$/.test(projectId)) {
        setError('The project address is invalid.');
        setLoading(false);
        return;
      }
      try {
        const [projectResult, pagesResult] = await Promise.all([
          projectService.get(Number(projectId)),
          projectService.pages(Number(projectId)),
        ]);
        if (cancelled) return;
        setProject(projectResult.data);
        setPages(pagesResult.data);
      } catch (reason) {
        if (!cancelled) setError(reason instanceof Error ? reason.message : 'Unable to load this project workspace.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [projectId]);

  if (loading) return <section className="panel project-empty" aria-live="polite">Loading project workspace…</section>;
  if (!project) return <section className="panel project-empty"><h1>Project unavailable</h1><p role="alert">{error || 'This project could not be found.'}</p><Link className="btn" to={ROUTE_PATHS.studio.projects}>Back to projects</Link></section>;

  const designerUrl = ROUTE_PATHS.studio.projectDesign(project.id);
  const shellRegions = project.shell_layout?.regions ?? ['header', 'left_sidebar', 'content', 'footer'];

  return <div className="project-workspace-page">
    <header className="page-head project-workspace-heading">
      <div className="project-workspace-heading-top">
        <div className="project-workspace-title">
          <div className="eyebrow"><Link to={ROUTE_PATHS.studio.projects}>Projects</Link> / Workspace</div>
          <h1>{project.name}</h1>
        </div>
        <div className="actions">
          <Link className="btn" to={ROUTE_PATHS.studio.projectEdit(project.id)}>Project settings</Link>
          <Link className="btn btn-primary" to={designerUrl}>＋ Design a page</Link>
        </div>
      </div>
      <p className="lead">{project.description || 'Your application workspace. Manage pages, configure the application shell and continue designing.'}</p>
      <div className="project-workspace-tags"><span className="pill">{project.project_type} application</span><span className="pill">{project.framework}</span><span className="pill">{project.language}</span><span className="project-status">{project.status}</span></div>
    </header>

    {error && <div className="project-alert" role="alert">{error}</div>}

    <section className="project-workspace-stats" aria-label="Project summary">
      <article className="panel"><span>Pages</span><strong>{pages.length}</strong><small>Saved in this project</small></article>
      <article className="panel"><span>Application shell</span><strong>{shellRegions.length}</strong><small>Configured layout regions</small></article>
      <article className="panel"><span>Technology stack</span><strong>{project.tech_stack?.length ?? 0}</strong><small>Selected technologies</small></article>
    </section>

    <div className="project-workspace-grid">
      <section className="panel project-workspace-pages">
        <div className="project-workspace-section-head"><div><h2>Pages</h2><p className="muted">Build and manage the screens in your application.</p></div><Link className="btn btn-primary" to={designerUrl}>＋ New page</Link></div>
        {pages.length === 0 ? <div className="project-workspace-empty"><div className="project-empty-icon">▤</div><h3>No pages yet</h3><p className="muted">Start with your first page and add reusable UI components in the visual designer.</p><Link className="btn btn-primary" to={designerUrl}>Open Page Designer</Link></div> : <div className="project-workspace-page-list">{pages.map(page => <article className="project-workspace-page-row" key={page.id}><div className="project-page-symbol">▤</div><div className="project-page-details"><strong>{page.name}</strong><small>/{page.slug} · {(page.content?.components?.length ?? 0)} components</small></div><Link className="btn" to={`${ROUTE_PATHS.studio.pages}/${page.id}`}>Open designer</Link></article>)}</div>}
      </section>

      <aside className="project-workspace-side">
        <section className="panel"><h2>Workspace tools</h2><div className="project-workspace-tools">
          <Link to={designerUrl}><b>▣</b><span><strong>Page Designer</strong><small>Design pages visually</small></span><i>→</i></Link>
          <Link to={ROUTE_PATHS.studio.projectTemplate(project.id)}><b>▦</b><span><strong>Application Shell</strong><small>Configure header, sidebars and footer</small></span><i>→</i></Link>
          <Link to={ROUTE_PATHS.studio.tokens}><b>◇</b><span><strong>Design Tokens</strong><small>Manage reusable design values</small></span><i>→</i></Link>
          <Link to={ROUTE_PATHS.studio.templates}><b>▤</b><span><strong>Templates</strong><small>Explore reusable starting points</small></span><i>→</i></Link>
        </div></section>
        <section className="panel project-workspace-configuration"><h2>Project configuration</h2><dl><div><dt>Project type</dt><dd>{project.project_type}</dd></div><div><dt>Language</dt><dd>{project.language}</dd></div><div><dt>Framework</dt><dd>{project.framework}</dd></div><div><dt>Shell regions</dt><dd>{shellRegions.join(', ')}</dd></div></dl><Link to={ROUTE_PATHS.studio.projectEdit(project.id)}>Edit configuration →</Link></section>
      </aside>
    </div>
  </div>;
}
