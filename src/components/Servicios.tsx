const servicios = [
  {
    nombre: 'Corte de cabello',
    descripcion: 'Secado, tijera y máquina. Lavado y peinado incluidos.',
    precio: '$250',
  },
  {
    nombre: 'Barba clásica',
    descripcion: 'Perfilado con navaja, toalla caliente y bálsamo.',
    precio: '$180',
  },
  {
    nombre: 'Corte + barba',
    descripcion: 'El combo completo de la casa. Ahorras al combinar.',
    precio: '$380',
  },
  {
    nombre: 'Afeitado con navaja',
    descripcion: 'Toalla caliente, aceite de precafé y navaja fría.',
    precio: '$220',
  },
  {
    nombre: 'Corte infantil',
    descripcion: 'Corte cómodo y rápido para los más pequeños.',
    precio: '$200',
  },
  {
    nombre: 'Domicilio',
    descripcion: 'Llevamos la barbería hasta tu casa u oficina.',
    precio: '$450',
  },
]

function Servicios() {
  return (
    <section id="servicios" className="section">
      <div className="section__head">
        <p className="section__eyebrow">Carta de servicios</p>
        <h2 className="section__title">Nuestros servicios</h2>
      </div>

      <div className="card-grid">
        {servicios.map((servicio, index) => (
          <article key={servicio.nombre} className="service-card">
            <span className="service-card__num" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="service-card__name">{servicio.nombre}</h3>
            <p className="service-card__desc">{servicio.descripcion}</p>
            <p className="service-card__price">{servicio.precio}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Servicios