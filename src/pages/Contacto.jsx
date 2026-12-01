
import './Contacto.css'

function Contacto() {
  return (
    <section className="pagina-contacto">

      <div className="contacto-intro">
        <h1>Contacto</h1>

        <h2>Cabañas del Salado</h2>

        <p>
          Alquiler temporario en General Belgrano.
        </p>

        <p>
          Un lugar para descansar, disfrutar de la naturaleza
          y compartir momentos especiales.
        </p>
      </div>

      <div className="contacto-equipo">

        <h2>Nuestro equipo</h2>

        <p>
          Estamos para ayudarte y hacer que tu estadía
          sea una experiencia agradable.
        </p>

        <div className="contacto-team-cards">

          <article className="contacto-team-card">
            <img
              src="/equipo/avatar-ricardo.jpg"
              alt="Ricardo"
            />
            <h3>Ricardo</h3>
            <p>Administración</p>
          </article>

          <article className="contacto-team-card">
            <img
              src="/equipo/avatar-soledad.jpg"
              alt="Soledad"
            />
            <h3>Soledad</h3>
            <p>Atención al huésped</p>
          </article>

          <article className="contacto-team-card">
            <img
              src="/equipo/avatar-carlos.jpg"
              alt="Carlos"
            />
            <h3>Carlos</h3>
            <p>Mantenimiento</p>
          </article>

        </div>
      </div>

      <div className="contacto-ubicacion">

        <h2>¿Dónde estamos?</h2>

        <p>
          Encontranos en Aires del Salado,
          General Belgrano, provincia de Buenos Aires.
        </p>

        <div className="mapa-contenedor">
          <iframe
            src="https://www.google.com/maps?q=-35.7574601,-58.5104321&z=15&output=embed"
            title="Ubicación de Cabañas del Salado"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <a
          className="boton-como-llegar"
          href="https://www.google.com/maps/dir/?api=1&destination=-35.7574601,-58.5104321"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cómo llegar
        </a>

      </div>

    </section>
  )
}

export default Contacto
