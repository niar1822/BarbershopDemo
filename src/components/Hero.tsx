function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-section__inner">
        <p className="hero-section__eyebrow">Barbería tradicional desde 1987</p>
        <h1 className="hero-section__title">
          Estilo clásico,
          <br />
          <span>corte perfecto</span>
        </h1>
        <p className="hero-section__lead">
          Masas, navaja y tijera. La experiencia de barbería de toda la vida,
          con el trato que mereces.
        </p>
        <div className="hero-section__actions">
          <a href="#contacto" className="btn btn--gold">
            Reservar cita
          </a>
          <a href="#servicios" className="btn btn--outline">
            Ver servicios
          </a>
        </div>
      </div>

      <div className="barber-pole" aria-hidden="true">
        <div className="barber-pole__head" />
        <div className="barber-pole__tube" />
        <div className="barber-pole__base" />
      </div>
    </section>
  );
}

export default Hero;
