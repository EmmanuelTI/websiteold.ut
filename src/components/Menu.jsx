import { Link } from "react-router-dom";
import "./Menu.css";
import logo from "./logo.png"; // Importa tu imagen aquí

const Menu = () => {
  const menuItems = [
    { name: "Inicio", path: "/" },
    { name: "WhatsApp", path: "/whatsapp" },
    { name: "Videollamadas", path: "/videollamadas" },
    { name: "Navegador", path: "/navegador" },
    { name: "Pagos", path: "/pagos" },
    { name: "Seguridad", path: "/seguridad" },
  ];

  return (
    <nav className="menu-nav">
      <div className="menu-inner">
        <div className="logo-container">
          <img src={logo} alt="Logo" className="logo" />
        </div>
        <div className="menu-container">
          {menuItems.map((item) => (
            <Link key={item.name} to={item.path} className="menu-item">
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Menu;
