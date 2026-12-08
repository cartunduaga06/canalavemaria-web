import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Home, BookOpen, Heart } from 'lucide-react';
import logoAveMaria from '../assets/logo-ave-maria.webp?inline';

const Layout = () => {
  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="rosario-header-inner">
          <nav className="nav-bar" aria-label="Navegación principal">
            <a href="/" className="rosario-brand" aria-label="Ave María TV, inicio del sitio">
              <img src={logoAveMaria} alt="" width="42" height="42" />
              <span><strong>Ave María TV</strong><small>Comunidad de Fe</small></span>
            </a>
            <div className="nav-links">
              <a href="/" className="nav-item">Inicio</a>
              <a href="/videos/" className="nav-item">Vídeos</a>
              <a href="/oraciones/" className="nav-item">Oraciones</a>
              <NavLink to="/rezar" className="nav-item">Rezar</NavLink>
              <a href="/contacto/" className="nav-item">Contacto</a>
            </div>
          </nav>
        </div>
      </header>

      <main className="app-main container">
        <Outlet />
      </main>

      <footer className="app-footer">
        <div className="container">
          <nav className="bottom-nav">
            <Link to="/" className="bottom-nav-item">
              <Home size={24} />
              <span>Inicio</span>
            </Link>
            <Link to="/rezar" className="bottom-nav-item">
              <div className="rosary-icon-placeholder">📿</div>
              <span>Rezar</span>
            </Link>
            <Link to="/intenciones" className="bottom-nav-item">
              <Heart size={24} />
              <span>Intenciones</span>
            </Link>
            <Link to="/oraciones" className="bottom-nav-item">
              <BookOpen size={24} />
              <span>Oraciones</span>
            </Link>
          </nav>
        </div>
      </footer>

      <style>{`
        .app-wrapper {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .app-header {
          background: #fff;
          border-bottom: 1px solid #dbe6f2;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        .rosario-header-inner { max-width: 1180px; margin: 0 auto; padding: .55rem 1rem; }
        .nav-bar { display: flex; justify-content: space-between; align-items: center; gap: .65rem 1.5rem; }
        .rosario-brand { display: inline-flex; align-items: center; gap: .65rem; color: #17315e; text-decoration: none; font-family: system-ui, sans-serif; flex: none; }
        .rosario-brand img { display: block; border-radius: 50%; }
        .rosario-brand strong, .rosario-brand small { display: block; line-height: 1.2; }
        .rosario-brand small { color: #345a88; font-size: .7rem; }
        .nav-links { display: flex; flex-wrap: wrap; gap: .2rem .35rem; align-items: center; }
        .nav-item { display: inline-flex; align-items: center; min-height: 36px; padding: .35rem .6rem; color: #17315e; text-decoration: none; font-size: .9rem; border-radius: .35rem; }
        .nav-item:hover { background: #eef4ff; }
        .nav-item[aria-current=page], .nav-item[aria-current=page]:hover { color: #fff; background: #245cdb; }
        .nav-item:focus-visible, .rosario-brand:focus-visible { outline: 2px solid #245cdb; outline-offset: 2px; }
        @media (max-width: 560px) {
          .nav-bar { align-items: flex-start; flex-direction: column; gap: .3rem; }
          .rosario-header-inner { padding: .45rem .8rem; }
          .rosario-brand img { width: 36px; height: 36px; }
          .nav-links { gap: .1rem; }
          .nav-item { padding: .2rem .42rem; font-size: .82rem; min-height: 34px; }
        }
        .admin-link {
          opacity: 0.4;
          transition: opacity 0.2s;
        }
        .admin-link:hover {
          opacity: 1;
        }
        .app-main {
          flex: 1;
          padding-top: 2rem;
          padding-bottom: 6rem; /* Space for bottom nav */
          width: 100%;
        }
        .app-footer {
          background: var(--color-surface);
          border-top: 1px solid #e2e8f0;
          position: fixed;
          bottom: 0;
          width: 100%;
          padding: 0.5rem 0;
          z-index: 10;
        }
        .bottom-nav {
          display: flex;
          justify-content: space-around;
          align-items: center;
        }
        .bottom-nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-decoration: none;
          color: var(--color-text-light);
          font-size: 0.75rem;
          gap: 0.25rem;
        }
        .bottom-nav-item:hover, .bottom-nav-item:active {
          color: var(--color-primary);
        }
        .rosary-icon-placeholder {
          font-size: 1.5rem;
        }
      `}</style>
    </div>
  );
};

export default Layout;
