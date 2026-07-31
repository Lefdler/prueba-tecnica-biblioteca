import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import UsuariosPage from './pages/UsuariosPage';
import LibrosPage from './pages/LibrosPage';
import PrestamosPage from './pages/PrestamosPage';

export default function App() {
  return (
      <BrowserRouter>
        <div className="layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/usuarios" replace />} />
              <Route path="/usuarios" element={<UsuariosPage />} />
              <Route path="/libros" element={<LibrosPage />} />
              <Route path="/prestamos" element={<PrestamosPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
  );
}