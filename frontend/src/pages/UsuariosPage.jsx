import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

export default function UsuariosPage() {
    const [usuarios, setUsuarios] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        email: '',
        fechaNacimiento: ''
    });
    const [error, setError] = useState('');

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const cargarUsuarios = async () => {
        try {
            const res = await api.get('/usuarios');
            setUsuarios(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await api.post('/usuarios', formData);
            setIsModalOpen(false);
            setFormData({ nombre: '', apellido: '', email: '', fechaNacimiento: '' });
            cargarUsuarios();
        } catch (err) {
            setError(err.response?.data?.message || 'Error al guardar usuario');
        }
    };

    const eliminarUsuario = async (id) => {
        if (confirm('¿Desea eliminar este usuario?')) {
            try {
                await api.delete(`/usuarios/${id}`);
                cargarUsuarios();
            } catch (err) {
                alert(err.response?.data?.message || 'Error al eliminar');
            }
        }
    };

    return (
        <div>
            <div className="page-header">
                <h1>Gestión de Usuarios</h1>
                <button className="btn" onClick={() => setIsModalOpen(true)}>Nuevo Usuario</button>
            </div>

            <table className="data-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>Email</th>
                    <th>Fecha Nacimiento</th>
                    <th>Acciones</th>
                </tr>
                </thead>
                <tbody>
                {usuarios.map((u) => (
                    <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.nombre}</td>
                        <td>{u.apellido}</td>
                        <td>{u.email}</td>
                        <td>{u.fechaNacimiento}</td>
                        <td>
                            <button className="btn btn-danger btn-sm" onClick={() => eliminarUsuario(u.id)}>Eliminar</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {isModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content">
                        <h2>Crear Usuario</h2>
                        {error && <p style={{ color: 'var(--danger)', marginBottom: '12px' }}>{error}</p>}
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Nombre</label>
                                <input className="form-control" required value={formData.nombre} onChange={e => setFormData({ ...formData, nombre: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Apellido</label>
                                <input className="form-control" required value={formData.apellido} onChange={e => setFormData({ ...formData, apellido: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" className="form-control" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Fecha de Nacimiento</label>
                                <input type="date" className="form-control" required value={formData.fechaNacimiento} onChange={e => setFormData({ ...formData, fechaNacimiento: e.target.value })} />
                            </div>
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                <button type="button" className="btn" style={{ backgroundColor: 'var(--bg-input)' }} onClick={() => setIsModalOpen(false)}>Cancelar</button>
                                <button type="submit" className="btn">Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}