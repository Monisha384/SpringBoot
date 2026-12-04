import { Heart, Star, ShoppingCart, ArrowUpRight } from "lucide-react";
import type { Product } from "../types";
type Props={product:Product;liked:boolean;onLike:()=>void;onAdd:()=>void;onOpen:()=>void};
const money=(n:number)=>"₹"+n.toLocaleString("en-IN");
export default function ProductCard({product,liked,onLike,onAdd,onOpen}:Props){
 return <article className="product-card"><div className="product-image-wrap" onClick={onOpen}><img src={product.image} alt={product.name}/>{product.badge&&<span className="product-badge">{product.badge}</span>}<button className={`heart-btn ${liked?"liked":""}`} aria-label="Add to wishlist" onClick={e=>{e.stopPropagation();onLike();}}><Heart size={18} fill={liked?"currentColor":"none"}/></button></div>
 <div className="product-info"><span className="product-category">{product.category}</span><button className="product-name" onClick={onOpen}>{product.name}</button><div className="rating"><span><Star size={12} fill="currentColor"/> {product.rating}</span><small>({product.reviews.toLocaleString("en-IN")})</small></div><div className="price-row"><b>{money(product.price)}</b><del>{money(product.oldPrice)}</del><em>{Math.round((1-product.price/product.oldPrice)*100)}% off</em></div><button className="add-button" onClick={onAdd}><ShoppingCart size={16}/> Add to cart <ArrowUpRight size={15}/></button></div></article>
}