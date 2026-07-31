package com.biblioteca.api.repository;

import com.biblioteca.api.model.EstadoPrestamo;
import com.biblioteca.api.model.Prestamo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PrestamoRepository extends JpaRepository<Prestamo, Long> {
    List<Prestamo> findByUsuarioId(Long usuarioId);
    List<Prestamo> findByEjemplarLibroId(Long libroId);
    boolean existsByUsuarioIdAndEstadoPrestamoIn(Long usuarioId, List<EstadoPrestamo> estados);
}