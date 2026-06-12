export default function Header() {
  return (
    <header className="header">
      <a className="logo" href="/">
        <span className="logo-mark" />
        <span>Influencer Index</span>
      </a>
      <nav className="nav">
        <a href="#explorar">Explorar</a>
        <a href="/login">Soy creador</a>
        <a className="button primary" href="/login">Soy marca</a>
      </nav>
    </header>
  );
}
