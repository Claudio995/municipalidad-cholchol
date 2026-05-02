import { useState } from 'react';

function ContactForm() {
  // Estados para manejar el DOM dinámicamente
  const [formData, setFormData] = useState({ nombre: '', correo: '', mensaje: '' });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  // EVENTO 4: onChange (Captura la entrada del usuario en tiempo real)
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    
    // Validación en tiempo real: borra el error si el usuario empieza a escribir
    if (errores[id]) {
      setErrores({ ...errores, [id]: null });
    }
    setEnviado(false);
  };

  // EVENTO 5: onSubmit (Valida y procesa el formulario)
  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevosErrores = {};

    // Validaciones
    if (!formData.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio.';
    
    if (!formData.correo.trim()) {
      nuevosErrores.correo = 'El correo es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(formData.correo)) {
      nuevosErrores.correo = 'El formato del correo es inválido.';
    }
    
    if (!formData.mensaje.trim()) nuevosErrores.mensaje = 'El mensaje no puede estar vacío.';

    // Modificación del DOM basada en los resultados
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
    } else {
      setErrores({});
      setEnviado(true);
      setFormData({ nombre: '', correo: '', mensaje: '' }); // Limpia el formulario
    }
  };

  return (
    <section id="contacto" className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="container">
        <h2 className="text-center fw-bold mb-4" style={{ color: '#0d2b45' }}>Contáctanos</h2>
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            
            {/* Formulario accesible con validación */}
            <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow-sm" noValidate>
              
              <div className="mb-3">
                <label htmlFor="nombre" className="form-label fw-semibold">Nombre completo *</label>
                <input
                  type="text"
                  className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                  id="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  aria-invalid={errores.nombre ? "true" : "false"}
                />
                {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="correo" className="form-label fw-semibold">Correo electrónico *</label>
                <input
                  type="email"
                  className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
                  id="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  aria-invalid={errores.correo ? "true" : "false"}
                />
                {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
              </div>

              <div className="mb-4">
                <label htmlFor="mensaje" className="form-label fw-semibold">Mensaje *</label>
                <textarea
                  className={`form-control ${errores.mensaje ? 'is-invalid' : ''}`}
                  id="mensaje"
                  rows="4"
                  value={formData.mensaje}
                  onChange={handleChange}
                  aria-invalid={errores.mensaje ? "true" : "false"}
                ></textarea>
                {errores.mensaje && <div className="invalid-feedback">{errores.mensaje}</div>}
              </div>

              <button type="submit" className="btn btn-warning w-100 fw-bold" style={{ borderRadius: '50px' }}>
                Enviar Mensaje
              </button>

              {/* Modificación del DOM: Mensaje de éxito */}
              {enviado && (
                <div className="alert alert-success mt-4 text-center" role="alert">
                  ¡Gracias por contactarnos! Hemos recibido tu mensaje.
                </div>
              )}
            </form>

          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;