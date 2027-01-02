import type { IdentifiedEntity } from './api';
import type { TemplateRegion } from './template';
export interface ApplicationShell extends IdentifiedEntity { name:string; slug:string; category:string; description?:string|null; layout:{regions:TemplateRegion[]}; is_system:boolean; is_active:boolean; created_by?:number|null; }
export interface ApplicationShellInput { name:string; slug?:string; category?:string; description?:string; regions:TemplateRegion[]; }
