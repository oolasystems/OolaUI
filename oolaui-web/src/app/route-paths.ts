export const ROUTE_PATHS = {
  root: '/',
  login: '/login',
  about: '/about',
  contact: '/contact',
  requestDemo: '/request-demo',
  studio: {
    root: '/studio',
    tokens: '/studio/tokens',
    templates: '/studio/templates',
    pages: '/studio/pages',
    projects: '/studio/projects',
    projectCreate: '/studio/projects/create',
    projectEdit: (projectId: number | string) => `/studio/projects/${projectId}/edit`,
    projectTemplate: (projectId: number | string) => `/studio/projects/${projectId}/template`,
    projectDesign: (projectId: number | string) => `/studio/projects/${projectId}/design`,
  },
} as const;
