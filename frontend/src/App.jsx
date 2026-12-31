import { NavLink, Route, Routes } from 'react-router-dom'
import { Wallet, LayoutDashboard, Users, ReceiptText, ChartNoAxesCombined, Settings, Bell } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import Groups from './pages/Groups'
import Expenses from './pages/Expenses'
import Statistics from './pages/Statistics'
import SettingsPage from './pages/SettingsPage'
const links = [
  ['/', 'Tableau de bord', LayoutDashboard],
  ['/groups', 'Mes groupes', Users],
  ['/expenses', 'Dépenses', ReceiptText],
  ['/statistics', 'Statistiques', ChartNoAxesCombined],
  ['/settings', 'Paramètres', Settings],
]
export default function App() {
 return <div className="shell">
  <aside className="sidebar">
   <div className="brand"><span className="brand-icon"><Wallet/></span><div><b>Coloc<span>DZ</span></b><small>Les comptes bien partagés</small></div></div>
   <small className="nav-caption">ESPACE PERSONNEL</small>
   <nav>{links.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>isActive?'nav-link active':'nav-link'}><Icon size={18}/>{label}</NavLink>)}</nav>
   <div className="profile"><span>AM</span><div><b>Amel M.</b><small>Compte personnel</small></div></div>
  </aside>
  <main><header><span>ColocDZ <i>/</i> Espace personnel</span><Bell size={19}/></header><div className="content"><Routes>
   <Route path="/" element={<Dashboard/>}/><Route path="/groups" element={<Groups/>}/><Route path="/expenses" element={<Expenses/>}/><Route path="/statistics" element={<Statistics/>}/><Route path="/settings" element={<SettingsPage/>}/>
  </Routes></div></main>
 </div>
}