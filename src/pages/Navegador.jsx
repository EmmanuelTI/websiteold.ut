import "./css/Navegador.css";

const tutorials = [
  {
    title: "Abrir el navegador",
    description: "Aprende a abrir tu navegador favorito, como Chrome, Edge o Firefox.",
    url: "https://www.youtube.com/watch?v=qjk5IF3p1oI"
  },
  {
    title: "Buscar información en Google",
    description: "Escribe tus búsquedas en la barra de Google y encuentra resultados rápidos.",
    url: "https://www.youtube.com/watch?v=_IYS-30zPVE"
  },
  {
    title: "Abrir varias pestañas",
    description: "Aprende a abrir y organizar varias pestañas al mismo tiempo.",
    url: "https://www.youtube.com/watch?v=l-s62Q-4Zto"
  },
  {
    title: "Usar marcadores",
    description: "Guarda tus páginas favoritas usando los marcadores del navegador.",
    url: "https://www.youtube.com/watch?v=5uXMQY66atc"
  },
  {
    title: "Navegar de manera segura",
    description: "Consejos para evitar virus, estafas y páginas no seguras.",
    url: "https://www.youtube.com/watch?v=G1CKs7Audg4"
  },
  {
    title: "Descargar archivos",
    description: "Aprende a descargar documentos, fotos y programas desde Internet.",
    url: "https://www.youtube.com/watch?v=FIHCpvxxY_8"
  },
  {
    title: "Abrir enlaces en nuevas pestañas",
    description: "Cómo abrir un enlace sin cerrar la página actual.",
    url: "https://www.youtube.com/watch?v=0fIoq7vq6Qk"
  },
  {
    title: "Cerrar y salir del navegador",
    description: "Aprende a cerrar pestañas y salir de tu navegador correctamente.",
    url: "https://www.youtube.com/watch?v=7UfVQk7i7dI"
  }
];

const Navegador = () => {
  return (
    <div className="navegador-container">
      <h2 className="navegador-title">Aprende a usar un Navegador Web</h2>

 

      <div className="navegador-grid">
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

export default Navegador;
