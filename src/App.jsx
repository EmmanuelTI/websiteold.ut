import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WhatsApp from "./pages/WhatsApp";
import Videollamadas from "./pages/Videollamadas";
import Navegador from "./pages/Navegador";
import Pagos from "./pages/Pagos";
import Seguridad from "./pages/Seguridad";

import Footer from "./components/Footer";
import Menu from "./components/Menu";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
       
        <Menu /> {/* Aquí es donde se ve el menú */}
      
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/whatsapp" element={<WhatsApp />} />
            <Route path="/videollamadas" element={<Videollamadas />} />
            <Route path="/navegador" element={<Navegador />} />
            <Route path="/pagos" element={<Pagos />} />
            <Route path="/seguridad" element={<Seguridad />} />
          </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
