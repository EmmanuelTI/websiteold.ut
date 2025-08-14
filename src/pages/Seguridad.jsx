import "./css/Seguridad.css";

const tutorials = [
  {
    title: "Protege tus contraseñas",
    description: "Usa contraseñas únicas y seguras para cada cuenta. Nunca compartas tus claves.",
    url: "https://edu.gcfglobal.org/es/seguridad-en-internet/como-crear-una-contrasena-segura/1/"
  },
  {
    title: "Evita fraudes en línea",
    description: "Aprende a identificar enlaces sospechosos y proteger tu información personal.",
    url: "https://www.youtube.com/watch?v=muumYe6njmc"
  },
  {
    title: "Seguridad en redes Wi-Fi",
    description: "Consejos para conectarte a Wi-Fi público de manera segura y proteger tus datos.",
    url: "https://www.youtube.com/watch?v=2jjx92gH878"
  },
  {
    title: "Actualizar software",
    description: "Mantén tu sistema operativo y aplicaciones actualizados para mayor seguridad.",
    url: "https://www.youtube.com/watch?v=muumYe6njmc"
  }
];

const Seguridad = () => {
  return (
    <div className="seguridad-container">
      <h2 className="seguridad-title">Consejos de Seguridad Digital</h2>

      <p className="seguridad-description">
        Aprende cómo proteger tus datos, evitar fraudes y navegar de forma segura en internet.
      </p>

      <div className="seguridad-grid">
        {tutorials.map((tut, index) => (
          <div key={index} className="tutorial-card">
            <h3 className="tutorial-title">{tut.title}</h3>
            <p className="tutorial-description">{tut.description}</p>
            <a
              href={tut.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tutorial-link"
            >
              Ver tutorial
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Seguridad;
