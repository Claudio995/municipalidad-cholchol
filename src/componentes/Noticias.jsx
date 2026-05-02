import { useState, useEffect } from 'react'

const noticiasData = [
  { id: 1, titulo: 'Nuevo Programa de Vivienda Social', fecha: '28 Abril 2025', texto: 'La municipalidad lanza un nuevo programa para familias vulnerables de Cholchol.', categoria: 'Social' },
  { id: 2, titulo: 'Mejoramiento de Caminos Rurales', fecha: '20 Abril 2025', texto: 'Se iniciarán obras de pavimentación en sectores rurales de Cholchol.', categoria: 'Obras' },
  { id: 3, titulo: 'Feria Costumbrista 2025', fecha: '15 Abril 2025', texto: 'Este año la feria celebra la cultura mapuche con artesanía y gastronomía local.', categoria: 'Cultura' },
]

function Noticias() {
  const [noticias, setNoticias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [noticiaSeleccionada, setNoticiaSeleccionada] = useState(null)

  useEffect(() => {
    const cargarNoticias = setTimeout(() => {
      setNoticias(noticiasData)
      setCargando(false)
    }, 1200)
    return () => clearTimeout(cargarNoticias)
  }, [])

  const agregarNoticia = () => {
    const nueva = {
      id: noticias.length + 1,
      titulo: `Noticia Municipal ${noticias.length + 1}`,
      fecha: new Date().toLocaleDateString('es-CL'),
      texto: 'Nueva actualización de la Municipalidad de Cholchol para la comunidad.',
      categoria: 'General'
    }
    setNoticias(prev => [nueva, ...prev])
  }

  const eliminarNoticia = (id) => {
    setNoticias(prev => prev.filter(n => n.id !== id))
    if (noticiaSeleccionada === id) setNoticiaSeleccionada(null)
  }

  return (
    <section id="noticias" className="py-5" style={{ background: 'white' }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: '#0d2b45' }}>
            Noticias y Avisos
          </h2>
          <p className="text-muted">
            Mantente informado sobre lo que ocurre en tu municipio
          </p>
        </div>
        {cargando ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando noticias...</span>
            </div>
            <p className="mt-2 text-muted">Cargando noticias...</p>
          </div>
        ) : (
          <>
            <div className="text-end mb-3">
              <button
                className="btn btn-success btn-sm"
                onClick={agregarNoticia}
              >
                + Agregar Noticia
              </button>
            </div>
            <div className="row g-4">
              {noticias.map(noticia => (
                <div key={noticia.id} className="col-12 col-md-6 col-lg-4">
                  <div
                    className="card h-100 border-0 shadow-sm"
                    style={{ borderRadius: '12px' }}
                  >
                    <div
                      className="card-header"
                      style={{
                        background: '#0d2b45',
                        color: 'white',
                        borderRadius: '12px 12px 0 0'
                      }}
                    >
                      <small className="fw-bold">{noticia.categoria}</small>
                    </div>
                    <div className="card-body">
                      <h5 className="card-title fw-bold" style={{ color: '#0d2b45', fontSize: '0.95rem' }}>
                        {noticia.titulo}
                      </h5>
                      <h6 className="card-subtitle mb-2 text-muted">
                        <small>📅 {noticia.fecha}</small>
                      </h6>
                      <p className="card-text text-muted small">
                        {noticiaSeleccionada === noticia.id
                          ? noticia.texto + ' Haz clic en "Leer menos" para colapsar.'
                          : noticia.texto.substring(0, 60) + '...'}
                      </p>
                    </div>
                    <div className="card-footer d-flex justify-content-between bg-white border-0 pb-3">
                      <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => setNoticiaSeleccionada(
                          noticiaSeleccionada === noticia.id ? null : noticia.id
                        )}
                      >
                        {noticiaSeleccionada === noticia.id ? 'Leer menos' : 'Leer más'}
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => eliminarNoticia(noticia.id)}
                        aria-label={`Eliminar noticia ${noticia.titulo}`}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default Noticias