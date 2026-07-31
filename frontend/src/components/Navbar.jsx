import { NavLink } from 'react-router-dom';

export default function Navbar() {
    return (
        <aside className="sidebar">
            <h2 style={{ marginBottom: '32px', fontSize: '1.25rem' }}>Biblioteca App</h2>
            <nav>
                <NavLink to="/usuarios" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Usuarios
                </NavLink>
                <NavLink to="/libros" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Catálogo / Libros
                </NavLink>
                <NavLink to="/prestamos" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Préstamos
                </NavLink>
            </nav>
        </aside>
    );
}