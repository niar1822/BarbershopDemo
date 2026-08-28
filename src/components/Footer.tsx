const redes = [
  { nombre: 'Instagram', href: 'https://instagram.com' },
  { nombre: 'Facebook', href: 'https://facebook.com' },
  { nombre: 'WhatsApp', href: 'https://wa.me' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <p className="brand">
            <span className="brand__mark" aria-hidden="true">
              B
            </span>
            <span className="brand__name">
              Barbería <em>Clásica</em>
            </span>
          </p>
          <p className="site-footer__about">
            Tres generaciones cortando con orgullo: máquina, tijera y navaja,
            como debe ser.
          </p>
        </div>

        <div>
          <h3>Navegación</h3>
          <ul className="site-footer__links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#servicios">Servicios</a></li>
            <li><a href="#galeria">Galería</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

        <div>
          <h3>Redes</h3>
          <ul className="site-footer__links">
            {redes.map((red) => (
              <li key={red.nombre}>
                <a href={red.href} target="_blank" rel="noreferrer">
                  {red.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="site-footer__copy">
        © {new Date().getFullYear()} Barbería Clásica. Todos los derechos
        reservados.
      </p>
    </footer>
  )
}

export default Footer