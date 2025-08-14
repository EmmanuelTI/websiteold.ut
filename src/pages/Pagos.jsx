import "./css/Pagos.css";

const tutorials = [
  {
    title: "Pagar servicios en línea",
    description: "Aprende a pagar tus servicios como agua, luz y teléfono desde tu computadora o celular.",
    url: "https://www.youtube.com/watch?v=2iQ4BJ5GBsk"
  },
  {
    title: "Consultar saldo bancario",
    description: "Descubre cómo consultar tu saldo bancario desde la app o página web de tu banco.",
    url: "https://www.youtube.com/watch?v=3QrQbVyMyJA"
  },
  {
    title: "Pagar tu factura en línea",
    description: "Guía paso a paso para pagar tu factura en línea de manera segura.",
    url: "https://www.youtube.com/watch?v=9kYIJvgeK5Q"
  },
  {
    title: "Consultar saldo con Banco del Bienestar",
    description: "Aprende a consultar tu saldo desde la app del Banco del Bienestar.",
    url: "https://www.facebook.com/bancobienestar/videos/consulta-tu-saldo-a-trav%C3%A9s-de-nuestra-app-descarga-la-app-del-bancodelbienestar-/1313818519955736/"
  }
];

const Pagos = () => {
  return (
    <div className="pagos-container">
      <h2 className="pagos-title">Pagos y Consultas en Línea</h2>

      <p className="pagos-description">
        Aprende a realizar pagos de servicios, consultar saldos y recibir recibos digitales de manera segura.
      </p>

      <div className="pagos-grid">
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

export default Pagos;
