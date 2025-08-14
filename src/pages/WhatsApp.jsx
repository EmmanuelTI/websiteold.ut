import "./css/WhatsApp.css";

const tutorials = [
  {
    title: "Enviar un mensaje",
    description: "Aprende a enviar un mensaje por WhatsApp paso a paso.",
    url: "https://www.youtube.com/watch?v=1BmAmx4RX6U"
  },
  {
    title: "Agregar un contacto",
    description: "Descubre cómo agregar un nuevo contacto en WhatsApp.",
    url: "https://www.youtube.com/watch?v=I5yWlKyXpDs"
  },
  {
    title: "Crear un grupo",
    description: "Guía para crear un grupo de WhatsApp y añadir participantes.",
    url: "https://www.youtube.com/watch?v=zNNlm8Y_xP4"
  },
  {
    title: "Enviar documentos",
    description: "Aprende a enviar documentos como PDF o Word por WhatsApp.",
    url: "https://www.youtube.com/watch?v=Gg8hvxguNi8"
  },
  {
    title: "Configurar privacidad",
    description: "Ajusta la configuración de privacidad en WhatsApp.",
    url: "https://www.youtube.com/watch?v=qio3yImjSEA"
  },
  {
    title: "Enviar videos cortos",
    description: "Cómo enviar videos cortos desde WhatsApp.",
    url: "https://www.youtube.com/watch?v=q-YOpk6X0Ec"
  },
  {
    title: "Enviar mensajes de voz",
    description: "Aprende a enviar mensajes de voz en WhatsApp.",
    url: "https://www.youtube.com/watch?v=Gg8hvxguNi8"
  },
  {
    title: "Compartir ubicación",
    description: "Guía para compartir tu ubicación en WhatsApp.",
    url: "https://www.youtube.com/watch?v=Gg8hvxguNi8"
  }
];

const WhatsApp = () => {
  return (
    <div className="whatsapp-container">
      <h2 className="whatsapp-title">Aprende a usar WhatsApp</h2>

      <div className="whatsapp-grid">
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

export default WhatsApp;
