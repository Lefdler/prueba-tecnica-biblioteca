import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

export default function PrestamosPage() {
    const [usuarios, setUsuarios] = useState([]);
    const [isbn, setIsbn] = useState('');
    const [ejemplares, setEjemplares] = useState([]);
    const [usuarioId, setUsuarioId] = useState('');
    const [ejemplarId, setEjemplarId] = useState('');
    const [fechaPrestamo, setFechaPrestamo] = useState(new Date().toISOString().split('T')[0]);
    const [fechaDevolucion, setFechaDevolucion] = useState('');

    const [prestamosUsuario, setPrestamosUsuario] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        api.get('/usuarios').then(res => setUsuarios(res.data));
    }, []);

    const buscarEjemplares = async () => {
        if (!isbn) return;
        try {
            const res = await api.get(`/libros/ejemplares/disponibles?isbn=${isbn}`);
            setEjemplares(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const registrarPrestamo = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await api.post('/prestamos', {
                usuarioId: Number(usuarioId),
                ejemplarId: Number(ejemplarId),
                fechaPrestamo,
                fechaDevolucion
            });
            alert('Préstamo registrado exitosamente');
            setEjemplarId('');
            setIsbn('');
            setEjemplares([]);
            cargarPrestamosUsuario(usuarioId);
        } catch (err) {
            setError(err.response?.data?.message || 'Error al registrar el préstamo');
        }
    };

    const cargarPrestamosUsuario = async (id) => {
        setUsuarioId(id);
        if (!id) return;
        try {
            const res = await api.get(`/prestamos/usuario/${id}`);
            setPrestamosUsuario(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <div className="page-header">
                <h1>Gestión de Préstamos</h1>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                <div style={{ background: 'var(--bg-card)', padding: '24px', borderRadius: '8px' }}>
                    <h2 style={{ marginBottom: '16px' }}>Nuevo Préstamo</h2>
                    {error && <p style={{ color: 'var(--danger)', marginBottom: '12px' }}>{error}</p>}
                    <form onSubmit={registrarPrestamo}>
                        <div className="form-group">
                            <label>Usuario</label>
                            <select className="form-control" required value={usuarioId} onChange={e => cargarPrestamosUsuario(e.target.value)}>
                                <option value="">Seleccione un usuario</option>
                                {usuarios.map(u => (
                                    <option key={u.id} value={u.id}>{u.nombre} {u.apellido} ({u.email})</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Buscar Libro por ISBN</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <input className="form-control" value={isbn} onChange={e => setIsbn(e.target.value)} />
                                <button type="button" className="btn" onClick={buscarEjemplares}>Buscar</button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Ejemplar Disponible</label>
                            <select className="form-control" required value={ejemplarId} onChange={e => setEjemplarId(e.target.value)}>
                                <option value="">Seleccione ejemplar</option>
                                {ejemplares.map(ej => (
                                    <option key={ej.id} value={ej.id}>Código: {ej.codigoUnico}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Fecha de Préstamo</label>
                            <input type="date" className="form-control" required value={fechaPrestamo} onChange={e => setFechaPrestamo(e.target.value)} />
                        </div>

                        <div className="form-group">
                            <label>Fecha de Devolución</label>
                            <input type="date" className="form-control" required value={fechaDevolucion} onChange={e => setFechaDevolucion(e.target.value)} />
                        </div>

                        <button type="submit" className="btn" style={{ width: '100%' }}>Registrar Préstamo</button>
                    </form>
                </div>

                <div>
                    <h2 style={{ marginBottom: '16px' }}>Préstamos del Usuario</h2>
                    {usuarioId ? (
                        <table className="data-table">
                            <thead>
                            <tr>
                                <th>Libro</th>
                                <th>Préstamo</th>
                                <th>Devolución</th>
                                <th>Estado</th>
                            </tr>
                            </thead>
                            <tbody>
                            {prestamosUsuario.map(p => (
                                <tr key={p.id}>
                                    <td>{p.libroTitulo}</td>
                                    <td>{p.fechaPrestamo}</td>
                                    <td>{p.fechaDevolucion}</td>
                                    <td>
                      <span className={`badge badge-${p.estadoPrestamo.toLowerCase()}`}>
                        {p.estadoPrestamo}
                      </span>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    ) : (
                        <p style={{ color: 'var(--text-muted)' }}>Seleccione un usuario para ver su historial.</p>
                    )}
                </div>
            </div>
        </div>
    );
}