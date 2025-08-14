import "./css/Videollamadas.css";

const tutorials = [
  {
    title: "Videollamada en WhatsApp",
    description: "Aprende a iniciar una videollamada en WhatsApp paso a paso.",
    url: "https://www.youtube.com/watch?v=AhBeOHQsP_o"
  },
  {
    title: "Videollamada en Zoom",
    description: "Cómo unirte o crear una videollamada en Zoom.",
    url: "https://www.youtube.com/watch?v=eXYOk2O3vRA"
  },
  {
    title: "Compartir pantalla en Zoom",
    description: "Aprende a compartir tu pantalla durante una videollamada en Zoom.",
    url: "https://www.youtube.com/watch?v=8CwCsgZVgHE"
  },
  {
    title: "Invitar participantes en Zoom",
    description: "Cómo invitar amigos y familiares a tus videollamadas.",
    url: "https://www.youtube.com/watch?v=tje3Zup_8gE"
  },
  {
    title: "Ajustar cámara y micrófono en Zoom",
    description: "Configura correctamente tu cámara y micrófono antes de la videollamada.",
    url: "https://www.youtube.com/watch?v=UvDJrnf31DU"
  },
  {
    title: "Videollamada en Google Meet",
    description: "Cómo realizar videollamadas usando Google Meet.",
    url: "https://www.youtube.com/watch?v=W_EGo398Aps"
  },
  {
    title: "Videollamada en Messenger",
    description: "Inicia videollamadas usando Facebook Messenger.",
    url: "https://www.youtube.com/watch?v=g78HOAS9gqM"
  },
  {
    title: "Consejos de seguridad en videollamadas",
    description: "Mantén tus videollamadas seguras y privadas.",
    url: "https://www.youtube.com/watch?v=Wq_wZpNzn20"
  }
];

const Videollamadas = () => {
  return (
    <div className="videollamadas-container">
      <h2 className="videollamadas-title">Aprende a realizar Videollamadas</h2>

      <p className="videollamadas-description">
        Tutoriales paso a paso para realizar videollamadas con tus familiares y amigos usando aplicaciones como Zoom, WhatsApp, Google Meet y Messenger.
      </p>

      <div className="videollamadas-grid">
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

export default Videollamadas;
