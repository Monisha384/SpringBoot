export default function Header() {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark">✓</div>
        <span>task<span className="brand-accent">flow</span></span>
      </div>
      <div className="today-pill">
        <span className="live-dot" /> YOUR PERSONAL WORKSPACE
      </div>
    </header>
  );
}
