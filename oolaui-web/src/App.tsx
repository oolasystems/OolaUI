import type { ReactNode } from 'react'
import LandingPage from './features/dashboard/LandingPage'
import LoginPage from './features/auth/LoginPage'
import DesignTokensPage from './features/design-tokens/DesignTokensPage'
import TemplatesPage from './features/templates/TemplatesPage'
import PageDesignerPage from './features/pages/PageDesignerPage'
import { Brand } from './components/Brand'
import PublicInfoPage from './features/dashboard/PublicInfoPage'

function StudioShell({children}:{children:ReactNode}) {
  const path=window.location.pathname
  return <div className="studio-app"><header className="studio-topbar"><Brand studio/><nav><a className={path.includes('pages')?'active':''} href="/studio/pages">Page Designer</a><a className={path.includes('templates')?'active':''} href="/studio/templates">Templates</a><a className={path.includes('tokens')?'active':''} href="/studio/tokens">Design tokens</a><a href="https://oolasystems.com/" target="_blank" rel="noreferrer">OolaUI Admin</a><a className="signout" href="/login">Sign out</a></nav></header><main className="studio-shell">{children}</main></div>
}
export default function App(){const path=window.location.pathname;if(path==='/login'||path==='/studio/login')return <LoginPage/>;if(path==='/about')return <PublicInfoPage kind="about"/>;if(path==='/contact')return <PublicInfoPage kind="contact"/>;if(path==='/request-demo')return <PublicInfoPage kind="demo"/>;if(path==='/studio'||path==='/studio/tokens'||path==='/studio/design-tokens')return <StudioShell><DesignTokensPage/></StudioShell>;if(path==='/studio/templates')return <StudioShell><TemplatesPage/></StudioShell>;if(path==='/studio/pages'||path==='/studio/pages/create')return <StudioShell><PageDesignerPage/></StudioShell>;if(path.startsWith('/studio/pages/'))return <StudioShell><PageDesignerPage/></StudioShell>;return <LandingPage/>}
