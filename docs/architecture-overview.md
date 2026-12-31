flowchart TB
  U[User] --> UI[Oola UI: React + TypeScript + Vite]
  UI --> L[Laravel Application / API]
  L --> DB[(MySQL)]
  L --> FS[Private Asset Storage]
  L --> AUTH[Authentication and Project Access]
  L --> G[Generation Orchestrator]
  G --> AI[Approved AI Provider]
  L --> C[Connector Adapters]
  C --> FIG[Figma]
  C --> GH[GitHub]
  C --> SRC[Public URL / OpenAPI / Storybook]
  G --> IR[Versioned Design Intermediate Representation]
  IR --> R[React Generator — Initial]
  IR -. future .-> V[Vue Generator]
  IR -. future .-> A[Angular Generator]
  R --> OUT[Safe Preview / Export]
  V -. future .-> OUT
  A -. future .-> OUT
