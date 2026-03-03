import { NavLink, Outlet } from 'react-router-dom';

function Navigation() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">
          <h1>Price Checker</h1>
          <p className="tag">Quick totals with React</p>
        </div>
        <nav className="main-nav">
          <NavLink to="/" end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/price-checker" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Price Checker</NavLink>
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">Made with ❤️ — Practice Activity 4</footer>
    </div>
  );
}

export default Navigation;