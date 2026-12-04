import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import type { Product } from "../types";
type Props={items:{product:Product;qty:number}[];onClose:()=>void;onQty:(id:number,delta:number)=>void;onRemove:(id:number)=>void};
const money=(n:number)=>"₹"+n.toLocaleString("en-IN");
export default function CartDrawer({items,onClose,onQty,onRemove}:Props){
 const total=items.reduce((s,i)=>s+i.product.price*i.qty,0);
 return <div className="drawer-backdrop" onClick={onClose}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">YOUR BAG</span><h2>Shopping cart <small>({items.reduce((s,i)=>s+i.qty,0)} items)</small></h2></div><button className="icon-button" onClick={onClose}><X/></button></div>
 {items.length===0?<div className="empty-state"><ShoppingBag size={42}/><h3>Your cart is waiting</h3><p>Looks like you haven't added anything yet.</p><button className="primary-button" onClick={onClose}>Explore products</button></div>:<>
 <div className="cart-items">{items.map(({product,qty})=><div className="cart-item" key={product.id}><img src={product.image}/><div className="cart-item-info"><b>{product.name}</b><strong>{money(product.price)}</strong><div className="qty"><button onClick={()=>onQty(product.id,-1)}><Minus size={13}/></button><span>{qty}</span><button onClick={()=>onQty(product.id,1)}><Plus size={13}/></button><button className="remove" onClick={()=>onRemove(product.id)}><Trash2 size={14}/></button></div></div></div>)}</div>
 <div className="cart-summary"><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Delivery</span><b className="free">FREE</b></div><div className="total"><span>Total</span><b>{money(total)}</b></div><button className="primary-button checkout-button">Proceed to checkout <span>→</span></button><p>🔒 Secure checkout · Taxes included where applicable</p></div></>}
 </aside></div>
}