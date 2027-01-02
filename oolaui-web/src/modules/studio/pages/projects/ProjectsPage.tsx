import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../../../../app/route-paths';
import { OolaAlert, OolaButton, OolaDropdown, OolaInput, OolaPagination } from '../../../../components';
import { projectService } from '../../../../shared/services/project-service';
import type { Project } from '../../../../shared/types/project';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await projectService.list({ page, search: query, status });
      setProjects(result.data);
      setPageSize(result.meta?.per_page ?? 10);
      setTotal(result.meta?.total ?? result.data.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load projects.');
    } finally {
      setLoading(false);
    }
  }, [page, query, status]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  async function changeStatus(project: Project) {
    const next = project.status === 'active' ? 'archived' : 'active';
    try {
      await projectService.update(project.id, { status: next });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update project status.');
    }
  }

  async function remove(project: Project) {
    if (!window.confirm(`Permanently delete “${project.name}”? Its pages will also be deleted.`)) return;
    try {
      await projectService.remove(project.id);
      if (projects.length === 1 && page > 1) setPage((current) => current - 1);
      else await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete project.');
    }
  }

  return (
    <>
      <div className="page-head project-page-head">
        <div>
          <div className="eyebrow">Your workspace</div>
          <h1>Projects</h1>
          <p className="lead">Create, organize and continue building your applications in OolaUI Studio.</p>
        </div>
        <Link className="btn btn-primary project-create-link" to={ROUTE_PATHS.studio.planner}>＋ Create new project</Link>
      </div>

      <div className="project-toolbar project-toolbar--refined">
        <OolaInput aria-label="Search projects" placeholder="Search projects…" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} />
        <OolaDropdown
          aria-label="Project status"
          value={status}
          onChange={(event) => { setStatus(event.target.value); setPage(1); }}
          options={[{ value: 'all', label: 'All statuses' }, { value: 'active', label: 'Active' }, { value: 'archived', label: 'Archived' }]}
        />
        <span className="project-result-count">{total} {total === 1 ? 'project' : 'projects'}</span>
      </div>

      {error && <OolaAlert variant="error" className="project-page-alert">{error}</OolaAlert>}

      {loading ? (
        <section className="panel project-empty">Loading your projects…</section>
      ) : projects.length === 0 ? (
        <section className="panel project-empty">
          <div className="project-empty-icon">◇</div>
          <h2>{total ? 'No matching projects' : 'Start your first project'}</h2>
          <p className="muted">{total ? 'Try another search or status filter.' : 'Use the project wizard to choose your application type, framework and starting layout.'}</p>
          {!total && <Link className="btn btn-primary" to={ROUTE_PATHS.studio.planner}>Create your first project</Link>}
        </section>
      ) : (
        <>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-card-icon">{project.project_type === 'web' ? '⌘' : project.project_type === 'mobile' ? '▣' : '▤'}</div>
                <div className="project-card-content">
                  <div className="project-card-meta">
                    <span className="pill">{project.project_type} application</span>
                    <span className="project-status">{project.status}</span>
                  </div>
                  <h2>{project.name}</h2>
                  <p>{project.description || 'No project description yet.'}</p>
                  <div className="project-stack">{[project.framework, project.language, ...(project.tech_stack ?? []).slice(0, 2)].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}</div>
                </div>
                <div className="project-card-actions">
                  <Link className="btn" to={ROUTE_PATHS.studio.projectEdit(project.id)}>Edit details</Link>
                  <Link className="btn btn-primary" to={ROUTE_PATHS.studio.projectWorkspace(project.id)}>Open project</Link>
                  <OolaButton variant="outline" onClick={() => void changeStatus(project)}>{project.status === 'active' ? 'Archive' : 'Restore'}</OolaButton>
                  <OolaButton variant="danger" onClick={() => void remove(project)}>Delete</OolaButton>
                </div>
              </article>
            ))}
          </div>
          <OolaPagination
            className="project-pagination"
            page={page}
            pageSize={pageSize}
            total={total}
            onPageChange={setPage}
          />
        </>
      )}
    </>
  );
}
