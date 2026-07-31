import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

export default function LibrosPage() {
    const [libros, setLibros] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        titulo: '', isbn: '', edicion: '', fechaPublicacion: '', autor: ''
    });
    const [ejemplarCodigo, setEjemplarCodigo] = useState('');
    const [selectedLibroId, setSelectedLibroId] = useState(null);

    useEffect(() => {
        cargarLibros();
    }, []);

    const cargarLibros = async () => {
        try {
            const res = await api.get('/libros');
            setLibros(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/libros', formData);
            setIsModalOpen(false);
            setFormData({ titulo: '', isbn: '', edicion: '', fechaPublicacion: '', autor: '' });
            cargarLibros();
        } catch (err) {
            alert(err.response?.data?.message || 'Error al guardar libro');
        }
    };

    const agregarEjemplar = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/libros/${selectedLibroId}/ejemplares?codigoUnico=${ejemplarCodigo}`);
            setEjemplarCodigo('');
            setSelectedLibroId(null);
            alert('Ejemplar agregado correctamente');
        } catch (err) {
            alert(err.response?.data?.message || 'Error al agregar ejemplar');
        }
    };

    return (
        <div>
            <div className="page-header">
                <h1>Catálogo de Libros</h1>
                <button className="btn" onClick={() => setIsModalOpen(true)}>Nuevo Libro</button>
            </div>

            <table className="data-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Título</th>
                    <th>ISBN</th>
                    <th>Edición</th>
                    <th>Autor</th>
                    <th>Publicación</th>
                    <th>Acciones</th>
                </tr>
                </thead>
                <tbody>
                {libros.map((l) => (
                    <tr key={l.id}>
                        <td>{l.id}</td>
                        <td>{l.titulo}</td>
                        <td>{l.isbn}</td>
                        <td>{l.edicion}</td>
                        <td>{l.autor}</td>
                        <td>{l.fechaPublicacion}</td>
                        <td>
                            <button className="btn btn-sm" onClick={() => setSelectedLibroId(l.id)}>+ Ejemplar</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {isModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content">
                        <h2>Crear Libro</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Título</label>
                                <input className="form-control" required value={formData.titulo} onChange={e => setFormData({ ...formData, titulo: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>ISBN</label>
                                <input className="form-control" required value={formData.isbn} onChange={e => setFormData({ ...formData, isbn: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Edición</label>
                                <input className="form-control" required value={formData.edicion} onChange={e => setFormData({ ...formData, edicion: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Autor</label>
                                <input className="form-control" required value={formData.autor} onChange={e => setFormData({ ...formData, autor: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Fecha Publicación</label>
                                <input type="date" className="form-control" required value={formData.fechaPublicacion} onChange={e => setFormData({ ...formData, fechaPublicacion: e.target.value })} />
                            </div>
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                <button type="button" className="btn" style={{ backgroundColor: 'var(--bg-input)' }} onClick={() => setIsModalOpen(false)}>Cancelar</button>
                                <button type="submit" className="btn">Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {selectedLibroId && (
                <div className="modal-backdrop">
                    <div className="modal-content">
                        <h2>Agregar Ejemplar Físico</h2>
                        <form onSubmit={agregarEjemplar}>
                            <div className="form-group">
                                <label>Código Único (Código de Barras)</label>
                                <input className="form-control" required value={ejemplarCodigo} onChange={e => setEjemplarCodigo(e.target.value)} />
                            </div>
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                <button type="button" className="btn" style={{ backgroundColor: 'var(--bg-input)' }} onClick={() => setSelectedLibroId(null)}>Cancelar</button>
                                <button type="submit" className="btn">Agregar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}