import { Search, ShoppingCart, Heart, UserRound, MapPin, Menu } from "lucide-react";

type Props = { query:string; setQuery:(v:string)=>void; cartCount:number; wishlistCount:number; onCart:()=>void; onWishlist:()=>void; onAccount:()=>void; };
export default function Header({query,setQuery,cartCount,wishlistCount,onCart,onWishlist,onAccount}:Props) {
  return <>
    <div className="top-strip"><span>✨ Big savings, better choices</span><span>Free delivery on orders above ₹999</span><span>Easy returns · Secure payments</span></div>
    <header className="header">
      <button className="mobile-menu icon-button" aria-label="Menu"><Menu/></button>
      <a className="brand" href="#"><span className="brand-mark">N</span><span>NOVA<small>SHOPPING, REIMAGINED</small></span></a>
      <div className="delivery"><MapPin size={17}/><span><small>Deliver to</small><b>India</b></span></div>
      <label className="search-box"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search for products, brands and more"/><kbd>⌘ K</kbd></label>
      <div className="header-actions">
        <button className="action" onClick={onAccount}><UserRound/><span>Account</span></button>
        <button className="action count-action" onClick={onWishlist}><Heart/><span>Wishlist</span>{wishlistCount>0&&<i>{wishlistCount}</i>}</button>
        <button className="action count-action" onClick={onCart}><ShoppingCart/><span>Cart</span>{cartCount>0&&<i>{cartCount}</i>}</button>
      </div>
    </header>
    <nav className="nav"><a className="nav-active" href="#">Home</a><a href="#products">All products</a><a href="#categories">Categories</a><a href="#deals">Today's deals</a><a href="#products">Best sellers</a><a href="#footer">Customer service</a><span className="nav-right">NOVA Plus <b>•</b> Extra benefits</span></nav>
  </>;
}