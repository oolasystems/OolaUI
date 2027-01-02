import { api } from './api-service';
import type { ApiCollection } from '../types/api';
import type { ApplicationShell, ApplicationShellInput } from '../types/application-shell';
const base='/api/v1/application-shells';
export const applicationShellService={
 list(params:{page?:number;search?:string;category?:string}={}):Promise<ApiCollection<ApplicationShell>>{const q=new URLSearchParams();if(params.page)q.set('page',String(params.page));if(params.search)q.set('q',params.search);if(params.category&&params.category!=='All')q.set('category',params.category);return api.get(`${base}${q.size?`?${q.toString()}`:''}`);},
 create(input:ApplicationShellInput):Promise<{data:ApplicationShell}>{return api.post(base,input);},
 update(id:ApplicationShell['id'],input:ApplicationShellInput):Promise<{data:ApplicationShell}>{return api.put(`${base}/${id}`,input);},
 duplicate(id:ApplicationShell['id']):Promise<{data:ApplicationShell}>{return api.post(`${base}/${id}/duplicate`);},
 remove(id:ApplicationShell['id']):Promise<void>{return api.delete(`${base}/${id}`);}
};
