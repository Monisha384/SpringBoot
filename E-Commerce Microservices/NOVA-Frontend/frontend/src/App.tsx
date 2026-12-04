import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, ChevronDown, SlidersHorizontal, Sparkles, Truck, ShieldCheck, RefreshCw, X } from "lucide-react";
import Header from "./components/Header";
import CategoryStrip from "./components/CategoryStrip";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import { products } from "./data/products";
import type { Product } from "./types";

export default function App(){
 const [query,setQuery]=useState(""); const [category,setCategory]=useState("All"); const [sort,setSort]=useState("featured");
 const [cart,setCart]=useState<{product:Product;qty:number}[]>([]); const [wishlist,setWishlist]=useState<number[]>([]);
 const [cartOpen,setCartOpen]=useState(false); const [accountOpen,setAccountOpen]=useState(false); const [toast,setToast]=useState("");
 const filtered=useMemo(()=>products.filter(p=>(category==="All"||p.category===category)&&`${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==="price-low"?a.price-b.price:sort==="price-high"?b.price-a.price:sort==="rating"?b.rating-a.rating:0),[category,query,sort]);
 const add=(p:Product)=>{setCart(old=>{const found=old.find(i=>i.product.id===p.id);return found?old.map(i=>i.product.id===p.id?{...i,qty:i.qty+1}:i):[...old,{product:p,qty:1}];});setToast(`${p.name} added to cart`);setTimeout(()=>setToast(""),2200);};
 const qty=(id:number,d:number)=>setCart(old=>old.map(i=>i.product.id===id?{...i,qty:i.qty+d}:i).filter(i=>i.qty>0));
 const count=cart.reduce((s,i)=>s+i.qty,0);
 return <><Header query={query} setQuery={setQuery} cartCount={count} wishlistCount={wishlist.length} onCart={()=>setCartOpen(true)} onWishlist={()=>{setCategory("All");setQuery("");document.getElementById("products")?.scrollIntoView({behavior:"smooth"});setToast("Your wishlist is saved for this session");setTimeout(()=>setToast(""),2200);}} onAccount={()=>setAccountOpen(true)}/>
 <main>
 <section className="hero" id="deals"><div className="hero-copy"><span className="hero-kicker"><Sparkles size={14}/> THE NOVA EDIT · SEASONAL PICKS</span><h1>Good finds.<br/><i>Great everyday.</i></h1><p>Discover the things you love, from the brands you trust. All in one place.</p><div className="hero-buttons"><a href="#products" className="hero-cta">Explore collection <ArrowRight size={17}/></a><span>Curated for your everyday</span></div><div className="hero-trust"><span><BadgeCheck/> Quality picks</span><span><Truck/> Fast delivery</span></div></div><div className="hero-visual"><div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200" alt="Curated shopping collection"/><div className="hero-note"><span>THE NOVA PROMISE</span><b>More choice.<br/>Less compromise.</b></div><div className="hero-index">01 <span>/</span> 04</div></div></section>
 <div className="benefits"><div><Truck/><span><b>Free delivery</b><small>On orders above ₹999</small></span></div><div><ShieldCheck/><span><b>Secure payments</b><small>Protected checkout</small></span></div><div><RefreshCw/><span><b>Easy returns</b><small>Hassle-free experience</small></span></div><div><BadgeCheck/><span><b>Curated quality</b><small>Products worth choosing</small></span></div></div>
 <CategoryStrip active={category} onSelect={setCategory}/>
 <section className="products-section" id="products"><div className="section-heading products-heading"><div><span className="eyebrow">THE NOVA COLLECTION</span><h2>{category==="All"?"Popular right now":category}</h2><p>Handpicked favourites, just for you.</p></div><div className="product-controls"><button className="filter-button"><SlidersHorizontal size={16}/> Filters</button><label className="sort-select">Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option><option value="rating">Top rated</option></select><ChevronDown size={14}/></label></div></div>
 <div className="filter-pills"><button className={category==="All"?"pill-active":""} onClick={()=>setCategory("All")}>All products</button>{["Mobiles","Electronics","Fashion","Home","Beauty","Appliances"].map(c=><button key={c} className={category===c?"pill-active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
 {filtered.length?<div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p} liked={wishlist.includes(p.id)} onLike={()=>setWishlist(w=>w.includes(p.id)?w.filter(x=>x!==p.id):[...w,p.id])} onAdd={()=>add(p)} onOpen={()=>{setToast(`${p.name} · ${p.description}`);setTimeout(()=>setToast(""),3000);}}/>)}</div>:<div className="no-results"><h3>No products found</h3><p>Try another search or category.</p><button onClick={()=>{setQuery("");setCategory("All");}}>Clear filters</button></div>}
 <div className="view-all"><button onClick={()=>{setCategory("All");setQuery("");}}>View all products <ArrowRight size={16}/></button></div></section>
 <section className="promo-band"><div><span className="eyebrow">A LITTLE SOMETHING EXTRA</span><h2>Make room for<br/><i>better everyday.</i></h2><p>Discover new favourites across the categories you love.</p><a href="#categories">Explore all categories <ArrowRight size={16}/></a></div><div className="promo-image"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000" alt="Fashion collection"/></div></section>
 </main><Footer/>
 {cartOpen&&<CartDrawer items={cart} onClose={()=>setCartOpen(false)} onQty={qty} onRemove={id=>setCart(c=>c.filter(i=>i.product.id!==id))}/>}
 {accountOpen&&<div className="modal-backdrop" onClick={()=>setAccountOpen(false)}><div className="account-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setAccountOpen(false)}><X/></button><span className="eyebrow">WELCOME TO NOVA</span><h2>Your account</h2><p>Sign in to manage your orders, wishlist and profile.</p><input placeholder="Email address"/><input placeholder="Password" type="password"/><button className="primary-button" onClick={()=>{setAccountOpen(false);setToast("Authentication will be connected to the backend.");setTimeout(()=>setToast(""),2500);}}>Continue</button><small>New to NOVA? <a href="#footer">Create an account</a></small></div></div>}
 {toast&&<div className="toast">{toast}</div>}
 </>;
}