
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ROUTE_PATHS } from "../../../../app/route-paths";
import { projectService } from "../../../../shared/services/project-service";
import type { Project } from "../../../../shared/types/project";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchProjects() {
      try {
        const result = await projectService.list();

        if (!cancelled) {
          setProjects(result.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load projects.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <div className="page-head project-page-head">
        <div>
          <div className="eyebrow">Your workspace</div>
          <h1>Projects</h1>
          <p className="lead">
            Create, organize and continue building your applications in OolaUI
            Studio.
          </p>
        </div>

        <Link
          className="btn btn-primary"
          to={ROUTE_PATHS.studio.projectCreate}
        >
          ＋ Create new project
        </Link>
      </div>

      {error && (
        <div className="project-alert" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <section className="panel project-empty">
          Loading your projects…
        </section>
      ) : projects.length === 0 ? (
        <section className="panel project-empty">
          <div className="project-empty-icon">◇</div>
          <h2>Start your first project</h2>
          <p className="muted">
            Use the project wizard to choose your application type, framework
            and starting layout.
          </p>
          <Link
            className="btn btn-primary"
            to={ROUTE_PATHS.studio.projectCreate}
          >
            Create your first project
          </Link>
        </section>
      ) : (
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card-icon">
                {project.project_type === "web"
                  ? "⌘"
                  : project.project_type === "mobile"
                    ? "▣"
                    : "▤"}
              </div>

              <div className="project-card-content">
                <div className="project-card-meta">
                  <span className="pill">
                    {project.project_type} application
                  </span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h2>{project.name}</h2>

                <p>
                  {project.description || "No project description yet."}
                </p>

                <div className="project-stack">
                  {[
                    project.framework,
                    project.language,
                    ...(project.tech_stack ?? []).slice(0, 2),
                  ].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <small>Workspace: {project.workspace_path}</small>
              </div>

              <div className="project-card-actions">
                <Link
                  className="btn"
                  to={ROUTE_PATHS.studio.projectEdit(project.id)}
                  aria-label={`Edit ${project.name} settings`}
                >
                  Edit details
                </Link>
                <Link
                  className="btn btn-primary"
                  to={ROUTE_PATHS.studio.projectDesign(project.id)}
                  aria-label={`Open ${project.name}`}
                >
                  Open project
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
