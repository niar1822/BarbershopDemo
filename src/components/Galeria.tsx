const estilos = [
  { nombre: 'Desvanecido', nota: 'Fade clásico' },
  { nombre: 'Skin fade', nota: 'Degradado profundo' },
  { nombre: 'Barba perfilada', nota: 'Navaja y cera' },
  { nombre: 'Corte ejecutivo', nota: 'Formal y limpio' },
  { nombre: 'Afeitado de lujo', nota: 'Toalla caliente' },
  { nombre: 'Estilo vintage', nota: 'Peinado hacia atrás' },
]

function Galeria() {
  return (
    <section id="galeria" className="section section--alt">
      <div className="section__head">
        <p className="section__eyebrow">Nuestro trabajo</p>
        <h2 className="section__title">Galería</h2>
      </div>

      <div className="gallery-grid">
        {estilos.map((estilo, index) => (
          <figure key={estilo.nombre} className="gallery-item">
            <div
              className={`gallery-item__img gallery-item__img--${(index % 3) + 1}`}
              aria-hidden="true"
            >
              <span className="gallery-item__tone" />
            </div>
            <figcaption className="gallery-item__caption">
              <strong>{estilo.nombre}</strong>
              <span>{estilo.nota}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Galeria