import { categories } from "../data/products";
type Props={active:string;onSelect:(v:string)=>void};
export default function CategoryStrip({active,onSelect}:Props){
 return <section className="category-section" id="categories"><div className="section-heading"><div><span className="eyebrow">EXPLORE NOVA</span><h2>Shop by category</h2></div><span className="muted">Find something you'll love</span></div>
 <div className="category-grid">{categories.map(c=><button key={c.name} onClick={()=>onSelect(active===c.name?"All":c.name)} className={`category-card ${c.color} ${active===c.name?"selected":""}`}><span className="category-icon">{c.icon}</span><b>{c.name}</b></button>)}</div></section>
}