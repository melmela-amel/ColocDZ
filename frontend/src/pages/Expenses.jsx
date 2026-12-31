import { useEffect,useState } from 'react'
import { Plus } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import { demoExpenses } from '../data/demoData'
import { readExpenses,writeExpenses } from '../services/storage'
export default function Expenses(){
 const [items,setItems]=useState(()=>readExpenses(demoExpenses));const [title,setTitle]=useState('');const [amount,setAmount]=useState('');const [paidBy,setPaidBy]=useState('Amel')
 useEffect(()=>writeExpenses(items),[items])
 function submit(e){e.preventDefault();if(!title.trim()||Number(amount)<=0)return;setItems([{id:Date.now(),title:title.trim(),amount:Number(amount),paidBy,date:'À l’instant'},...items]);setTitle('');setAmount('')}
 return <><PageTitle title="Dépenses" description="Ajoutez et consultez les dépenses partagées."/><div className="panel"><h2>Ajouter une dépense</h2><form className="form" onSubmit={submit}><label>Libellé<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ex. : Courses" required/></label><label>Montant en DA<input type="number" min="1" value={amount} onChange={e=>setAmount(e.target.value)} required/></label><label>Payé par<select value={paidBy} onChange={e=>setPaidBy(e.target.value)}><option>Amel</option><option>Lina</option><option>Sara</option></select></label><button className="button"><Plus size={16}/> Enregistrer</button></form></div><div className="panel list-panel"><h2>Historique</h2>{items.map(e=><div className="expense" key={e.id}><div><b>{e.title}</b><small>Payé par {e.paidBy} · {e.date}</small></div><strong>{e.amount.toLocaleString('fr-FR')} DA</strong></div>)}</div><p className="note">Les données sont enregistrées dans le navigateur uniquement (localStorage).</p></>
}