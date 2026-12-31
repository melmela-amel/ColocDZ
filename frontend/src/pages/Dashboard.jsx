import { Link } from 'react-router-dom'
import { Plus, ReceiptText, ArrowRight } from 'lucide-react'
import { demoExpenses } from '../data/demoData'
import PageTitle from '../components/PageTitle'
export default function Dashboard(){
 const total=demoExpenses.reduce((s,e)=>s+e.amount,0)
 return <><PageTitle title="Bonjour Amel 👋" description="Voici un aperçu de vos dépenses partagées." action={<Link className="button" to="/expenses"><Plus size={16}/> Ajouter une dépense</Link>}/>
 <section className="welcome"><b>Une colocation plus simple, des comptes plus clairs.</b><p>Suivez les dépenses de vos groupes au même endroit.</p></section>
 <div className="stats"><article><small>Dépenses enregistrées</small><strong>{total.toLocaleString('fr-FR')} DA</strong><p>Montant des exemples affichés</p></article><article><small>Groupes actifs</small><strong>2</strong><p>Espaces de démonstration</p></article><article><small>Devise</small><strong>DZD</strong><p>Dinar algérien</p></article></div>
 <section className="panel"><div className="panel-head"><h2>Activité récente</h2><Link to="/expenses">Toutes les dépenses <ArrowRight size={14}/></Link></div>{demoExpenses.map(e=><div className="expense" key={e.id}><span className="expense-icon"><ReceiptText size={18}/></span><div><b>{e.title}</b><small>Payé par {e.paidBy} · {e.date}</small></div><strong>{e.amount.toLocaleString('fr-FR')} DA</strong></div>)}</section>
 <p className="note">Démonstration : les données sont temporaires et ne sont pas encore reliées à une base de données.</p></>
}