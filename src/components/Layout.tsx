import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="logo" onClick={closeMenu}>
            Демо
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-label="Отвори меню"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="hamburger" />
            <span className="hamburger" />
            <span className="hamburger" />
          </button>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
            <Link
              to="/"
              className={location.pathname === '/' ? 'active' : ''}
              onClick={closeMenu}
            >
              Начало
            </Link>
            <Link
              to="/about"
              className={location.pathname === '/about' ? 'active' : ''}
              onClick={closeMenu}
            >
              За нас
            </Link>
            <Link
              to="/contact"
              className={location.pathname === '/contact' ? 'active' : ''}
              onClick={closeMenu}
            >
              Контакти
            </Link>
          </nav>
        </div>
      </header>
      <main className="site-main">
        <Outlet />
      </main>
    </>
  );
}
