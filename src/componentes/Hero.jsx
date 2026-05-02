import { useState } from 'react';
import logoMunicipalidad from "../assets/logo.png";

function Hero() {
  const [contador, setContador] = useState(0);
  const [mensaje, setMensaje] = useState('');

  function handleVerMas() {
    const nuevo = contador + 1;
    setContador(nuevo);
    setMensaje('Has explorado el portal ' + nuevo + ' veces');
  }

  return (
    <section
      id="inicio"
      style={{
        background: 'linear-gradient(135deg, #0d2b45 0%, #1a5276 100%)',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        color: 'white'
      }}
    >
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-lg-7 mb-4 mb-lg-0">
            <p className="text-warning fw-bold text-uppercase mb-2">
              Región de La Araucanía
            </p>
            <h1 className="display-4 fw-bold mb-3">
              Municipalidad de{' '}
              <span style={{ color: '#f0a500' }}>Cholchol</span>
            </h1>
            <p className="lead mb-4" style={{ opacity: 0.9 }}>
              Trabajamos por el desarrollo y bienestar de nuestra comunidad.
              Encuentra aquí todos los servicios municipales disponibles.
            </p>
            
            <div className="d-flex gap-3 flex-wrap">
              <button
                className="btn btn-warning btn-lg fw-bold px-4"
                style={{ borderRadius: '50px' }}
                onClick={handleVerMas}
              >
                Explorar Servicios
              </button>
              
              <a
                href="#contacto"
                className="btn btn-outline-light btn-lg fw-bold px-4"
                style={{ borderRadius: '50px' }}
              >
                Contáctanos
              </a>
            </div>

            {mensaje && (
              <div
                className="mt-4 p-3 rounded border-start border-4 border-warning"
                style={{ 
                  background: 'rgba(240,165,0,0.1)', 
                  color: '#f0a500',
                  maxWidth: 'fit-content'
                }}
              >
                <i className="bi bi-info-circle me-2"></i>
                {mensaje}
              </div>
            )}
          </div>

         <div className="col-lg-5 text-center">
            <img 
              src={logoMunicipalidad} 
              alt="Logo oficial de la Municipalidad de Cholchol" 
              className="img-fluid rounded-circle"
              style={{ 
                width: '280px', 
                height: '280px', 
                objectFit: 'cover',
                border: '4px solid rgba(240,165,0,0.8)',
                boxShadow: '0 0 30px rgba(0,0,0,0.3)',
                backgroundColor: 'white'
              }} 
            />
          </div>
          
        </div>
      </div>
    </section>
  );
}

export default Hero;