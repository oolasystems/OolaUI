import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "../../../../app/route-paths";
import {
  OolaButton,
  OolaCard,
  OolaCheckbox,
  OolaDropdown,
  OolaInput,
} from "../../../../components";

const suggestions = [
  "Applicant, Admin, University Staff",
  "Registration, Application, Documents",
  "Yes, include a public website",
];

export default function ProjectPlannerPage() {
  const navigate = useNavigate();
  const [idea, setIdea] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [projectName, setProjectName] = useState("");
  const [projectType, setProjectType] = useState("web");
  const [language, setLanguage] = useState("TypeScript");
  const [framework, setFramework] = useState("React + Vite");
  const [stack, setStack] = useState(["React + Vite", "TypeScript", "Oola UI"]);

  function sendMessage(value = idea) {
    const text = value.trim();
    if (!text) return;
    setMessages((current) => [...current, text]);
    setIdea("");
    if (!projectName)
      setProjectName(text.length > 42 ? `${text.slice(0, 39)}…` : text);
  }

  function continueToSetup() {
    navigate(ROUTE_PATHS.studio.projectCreate, {
      state: {
        description: messages.join("\n\n"),
        name: projectName,
        projectType,
        language,
        framework,
        stack,
      },
    });
  }

  return (
    <div className="planner-page">
      <div className="planner-heading">
        <div>
          <span className="eyebrow">PROJECT WORKSPACE / NEW PROJECT</span>
          <h1>Create New Project</h1>
          <p>
            Plan, design and generate a complete application with the help of
            AI.
          </p>
        </div>
        <Link className="btn" to={ROUTE_PATHS.studio.projects}>
          Back to projects
        </Link>
      </div>
      <div className="planner-steps">
        <span className="active">
          <b>1</b> Plan with AI
        </span>
        <i />
        <span>
          <b>2</b> Project Settings
        </span>
        <i />
        <span>
          <b>3</b> Review &amp; Confirm
        </span>
        <i />
        <span>
          <b>4</b> Create Project
        </span>
      </div>
      <div className="planner-grid">
        <OolaCard className="planner-chat" padding="md">
          <header>
            <div className="planner-spark">✦</div>
            <div>
              <h2>
                AI Project Planner <small>Beta</small>
              </h2>
              <p>
                Let's plan your application. I'll ask a few questions and create
                a structured project setup for you.
              </p>
            </div>
            <OolaButton
              variant="outline"
              type="button"
              onClick={() => setMessages([])}
            >
              ↻ New Chat
            </OolaButton>
          </header>
          <div className="planner-conversation">
            <div className="planner-bubble assistant">
              <b>OolaUI assistant</b>
              <p>
                Hi! I'm your OolaUI assistant. To help you create the right
                project, please share a brief idea about the application you
                want to build.
              </p>
              <p>
                For example: “A student admission portal with online
                application, document upload and status tracking.”
              </p>
            </div>
            {messages.map((message, index) => (
              <div className="planner-bubble user" key={`${index}-${message}`}>
                {message}
              </div>
            ))}
            {messages.length > 0 && (
              <div className="planner-bubble assistant">
                <b>Planning prompt</b>
                <p>
                  Thanks. You can continue adding requirements, user roles,
                  modules and workflows. The project setup panel is ready for
                  you to refine.
                </p>
              </div>
            )}
          </div>
          <div className="planner-suggestions">
            Suggested responses:{" "}
            {suggestions.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => sendMessage(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <form
            className="planner-composer"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <OolaInput
              aria-label="Project idea"
              value={idea}
              onChange={(event) => setIdea(event.target.value)}
              placeholder="Type your answer or ask a question…"
            />
            <OolaButton
              variant="primary"
              type="submit"
              aria-label="Send message"
            >
              ➤
            </OolaButton>
          </form>
          <p className="planner-disclaimer">
            Planner conversation is currently a project brief workspace;
            AI-generated recommendations require an AI provider connection.
          </p>
        </OolaCard>
        <OolaCard className="planner-settings" padding="md">
          <div className="planner-settings-heading">
            <span>⚙</span>
            <div>
              <h2>Project Settings</h2>
              <p>Set the core options for your new project.</p>
            </div>
          </div>
          <label className="field">
            <span>Project name *</span>
            <OolaInput
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="University Admission Portal"
            />
          </label>
          <div className="form-row">
            <label className="field">
              <span>Language</span>
              <OolaDropdown
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                options={[
                  { value: "TypeScript", label: "TypeScript" },
                  { value: "JavaScript", label: "JavaScript" },
                  { value: "C#", label: "C#" },
                  { value: "PHP", label: "PHP" },
                  { value: "Python", label: "Python" },
                ]}
              />
            </label>
            <label className="field">
              <span>Framework</span>
              <OolaDropdown
                value={framework}
                onChange={(event) => setFramework(event.target.value)}
                options={[
                  { value: "React + Vite", label: "React + Vite" },
                  {
                    value: "React Native + Expo",
                    label: "React Native + Expo",
                  },
                  { value: "Angular", label: "Angular" },
                  { value: "Vue + Vite", label: "Vue + Vite" },
                  { value: "Laravel", label: "Laravel" },
                  { value: ".NET 10", label: ".NET 10" },
                ]}
              />
            </label>
          </div>
          <div className="field">
            <span>Project type *</span>
            <div className="planner-type">
              {[
                ["web", "▣", "Web Application"],
                ["mobile", "▯", "Mobile Application"],
                ["windows", "▦", "Windows Application"],
              ].map(([value, icon, label]) => (
                <button
                  type="button"
                  key={value}
                  className={projectType === value ? "selected" : ""}
                  onClick={() => setProjectType(value)}
                >
                  <b>{icon}</b>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <span>Tech Stack (common choices)</span>
            <div className="planner-stack">
              {[
                "React + Vite",
                "TypeScript",
                "Oola UI",
                "Tailwind CSS",
                "Axios",
                "React Router",
                "TanStack Query",
                "Chart.js",
                "Formik + Yup",
                "i18n",
                "PWA",
              ].map((item) => (
                <label
                  className={stack.includes(item) ? "selected" : ""}
                  key={item}
                >
                  <OolaCheckbox
                    checked={stack.includes(item)}
                    onChange={() =>
                      setStack((current) =>
                        current.includes(item)
                          ? current.filter((value) => value !== item)
                          : [...current, item],
                      )
                    }
                    aria-label={item}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>
          <div className="planner-info">
            ⓘ You can change these settings anytime from Project Settings.
          </div>
        </OolaCard>
      </div>
      <div className="planner-footer">
        <OolaButton
          variant="secondary"
          type="button"
          onClick={() => navigate(ROUTE_PATHS.studio.projects)}
        >
          Cancel
        </OolaButton>
        <OolaButton
          variant="primary"
          type="button"
          disabled={!projectName.trim()}
          onClick={continueToSetup}
        >
          Next: Project Settings →
        </OolaButton>
      </div>
    </div>
  );
}
