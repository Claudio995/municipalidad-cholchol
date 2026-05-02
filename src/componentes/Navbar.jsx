import { useState, useEffect } from 'react';

function NavbarMunicipal() {
  const [scrolled, setScrolled] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(function() {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener('scroll', handleScroll);
    return function() {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top"
      style={{
        backgroundColor: scrolled ? '#1a3a5c' : '#0d2b45',
        transition: 'background-color 0.3s ease'
      }}
    >
      <div className="container">
        <a className="navbar-brand text-white fw-bold fs-5" href="#inicio">
          Municipalidad de Cholchol
        </a>
        <button
          className="navbar-toggler"
          type="button"
          onClick={function() { setMenuAbierto(!menuAbierto); }}
          style={{ borderColor: 'white' }}
        >
          <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
        </button>
        <div className={menuAbierto ? 'collapse navbar-collapse show' : 'collapse navbar-collapse'}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a
                className="nav-link text-white mx-2"
                href="#inicio"
                onClick={function() { setMenuAbierto(false); }}
              >
                Inicio
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link text-white mx-2"
                href="#servicios"
                onClick={function() { setMenuAbierto(false); }}
              >
                Servicios
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link text-white mx-2"
                href="#noticias"
                onClick={function() { setMenuAbierto(false); }}
              >
                Noticias
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link text-white mx-2"
                href="#contacto"
                onClick={function() { setMenuAbierto(false); }}
              >
                Contacto
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavbarMunicipal;