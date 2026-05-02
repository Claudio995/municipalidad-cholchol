function Footer() {
  return (
    <footer style={{ background: '#0a1e30', color: 'white' }}>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Municipalidad de Cholchol</h5>
            <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>
              Trabajamos por el bienestar de nuestra comunidad en La Araucania.
            </p>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold mb-3 text-warning">Acceso Rapido</h6>
            <ul className="list-unstyled">
              <li className="mb-1">
                <a href="#inicio" className="text-white text-decoration-none">Inicio</a>
              </li>
              <li className="mb-1">
                <a href="#servicios" className="text-white text-decoration-none">Servicios</a>
              </li>
              <li className="mb-1">
                <a href="#noticias" className="text-white text-decoration-none">Noticias</a>
              </li>
              <li className="mb-1">
                <a href="#contacto" className="text-white text-decoration-none">Contacto</a>
              </li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold mb-3 text-warning">Contacto</h6>
            <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
              Av. Los Heroes 123, Cholchol<br />
              Tel: (045) 2 123 456<br />
              Email: contacto@municholchol.cl<br />
              Lunes a Viernes: 8:30 - 17:30
            </p>
          </div>
        </div>
        <hr style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
        <p className="text-center mb-0" style={{ opacity: 0.5, fontSize: '0.85rem' }}>
          2025 Municipalidad de Cholchol - Todos los derechos reservados
        </p>
      </div>
    </footer>
  )
}

export default Footer