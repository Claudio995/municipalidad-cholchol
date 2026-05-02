import { useEffect, useState } from 'react'
import Navbar from './componentes/Navbar'
import Hero from './componentes/Hero'
import Noticias from './componentes/Noticias'
import Servicios from './componentes/Servicios'
import ContactForm from './componentes/ContactForm'
import Footer from './componentes/Footer'

function App() {
  const [mostrarBienvenida, setMostrarBienvenida] = useState(true)

  useEffect(() => {
    console.log('Componente App montado - Municipalidad de Cholchol')
    const timer = setTimeout(() => setMostrarBienvenida(false), 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div>
      {mostrarBienvenida && (
        <div
          className="alert alert-info text-center fw-bold"
          role="alert"
          style={{ borderRadius: 0, marginBottom: 0 }}
        >
          👋 Bienvenido/a al nuevo sitio de la Municipalidad de Cholchol
        </div>
      )}
      <Navbar />
      <Hero />
      <Servicios />
      <Noticias />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default App