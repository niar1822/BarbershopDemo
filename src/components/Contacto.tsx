import { useState } from 'react'

const horario = [
  { dia: 'Lunes a viernes', hora: '9:00 – 20:00' },
  { dia: 'Sábado', hora: '9:00 – 18:00' },
  { dia: 'Domingo', hora: 'Cerrado' },
]

function Contacto() {
  const [enviado, setEnviado] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setEnviado(true)
  }

  return (
    <section id="contacto" className="section">
      <div className="section__head">
        <p className="section__eyebrow">Reservas</p>
        <h2 className="section__title">Agenda tu cita</h2>
      </div>

      <div className="contacto-grid">
        <div className="contacto-info">
          <p className="contacto-info__text">
            Visítanos o escribe para reservar. Te confirmamos tu cita en
            menos de 1 hora en horario de atención.
          </p>

          <h3>Horario</h3>
          <dl className="horario">
            {horario.map((item) => (
              <div key={item.dia} className="horario__row">
                <dt>{item.dia}</dt>
                <dd>{item.hora}</dd>
              </div>
            ))}
          </dl>

          <h3>Ubicación y teléfono</h3>
          <address className="contacto-info__address">
            Av. Los Barrios 1234, Centro
            <br />
            <a href="tel:+525512345678">+52 55 1234 5678</a>
          </address>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form__row">
            <label>
              Nombre
              <input type="text" name="nombre" placeholder="Tu nombre" required />
            </label>
            <label>
              Teléfono
              <input
                type="tel"
                name="telefono"
                placeholder="55 1234 5678"
                required
              />
            </label>
          </div>

          <label>
            Servicio
            <select name="servicio" required defaultValue="">
              <option value="" disabled>
                Elige un servicio
              </option>
              {['Corte de cabello', 'Barba clásica', 'Corte + barba', 'Afeitado con navaja'].map(
                (servicio) => (
                  <option key={servicio} value={servicio}>
                    {servicio}
                  </option>
                ),
              )}
            </select>
          </label>

          <label>
            Fecha
            <input type="date" name="fecha" required />
          </label>

          <label>
            Mensaje
            <textarea
              name="mensaje"
              rows={3}
              placeholder="Algún comentario para tu barbero…"
            />
          </label>

          <button type="submit" className="btn btn--gold btn--block">
            Confirmar reserva
          </button>

          {enviado && (
            <p className="form__ok" role="status">
              ¡Gracias! Te contactaremos para confirmar tu cita.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contacto