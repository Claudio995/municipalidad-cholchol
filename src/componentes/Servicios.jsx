import { useState } from 'react';

function Servicios() {
  // Estado para el efecto visual del mouse (Hover)
  const [hoverIndex, setHoverIndex] = useState(null);
  // Estado para mostrar la información al hacer clic
  const [activoIndex, setActivoIndex] = useState(null);

  const listaServicios = [
    { 
      id: 1, 
      titulo: 'Trámites en Línea', 
      icono: '📋',
      descripcion: 'Realiza tus pagos de patentes, permisos de circulación y solicitudes de certificados de forma rápida y segura desde tu hogar.' 
    },
    { 
      id: 2, 
      titulo: 'Salud Municipal', 
      icono: '🏥',
      descripcion: 'Accede a información sobre centros de salud local, reserva de horas médicas y programas de prevención para la comunidad.'
    },
    { 
      id: 3, 
      titulo: 'Educación', 
      icono: '📚',
      descripcion: 'Conoce nuestras escuelas municipales, programas de becas y talleres educativos para el desarrollo integral de los estudiantes.'
    }
  ];

  const handleToggleActivo = (index) => {
    // Si haces clic en la que ya está abierta, se cierra; si no, se abre la nueva
    setActivoIndex(activoIndex === index ? null : index);
  };

  return (
    <section id="servicios" className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="container text-center">
        <h2 className="fw-bold mb-5" style={{ color: '#0d2b45' }}>Nuestros Servicios</h2>
        <div className="row g-4">
          {listaServicios.map((servicio, index) => (
            <div className="col-md-4" key={servicio.id}>
              {/* EVENTO: Click, MouseEnter y MouseLeave */}
              <div
                className="card h-100 shadow-sm border-0 p-3"
                onClick={() => handleToggleActivo(index)}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
                style={{
                  transition: 'all 0.3s ease',
                  transform: hoverIndex === index ? 'translateY(-10px)' : 'translateY(0)',
                  boxShadow: hoverIndex === index ? '0 15px 30px rgba(0,0,0,0.1)' : 'none',
                  cursor: 'pointer',
                  borderBottom: activoIndex === index ? '5px solid #f0a500' : 'none',
                  borderRadius: '15px'
                }}
              >
                <div className="card-body">
                  <div className="display-4 mb-3">{servicio.icono}</div>
                  <h5 className="card-title fw-bold text-dark mb-3">{servicio.titulo}</h5>
                  
                  {/* Párrafo dinámico: Solo aparece al "pinchar" la tarjeta */}
                  {activoIndex === index && (
                    <p className="card-text text-muted small mt-3 animate__animated animate__fadeIn" style={{ lineHeight: '1.6' }}>
                      {servicio.descripcion}
                    </p>
                  )}
                  
                  <div className="mt-2">
                    <small className="text-warning fw-bold">
                      {activoIndex === index ? 'Ver menos' : 'Ver más información'}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Servicios;