package com.biblioteca.api.service;

import com.biblioteca.api.dto.EjemplarDTO;
import com.biblioteca.api.dto.LibroDTO;
import java.util.List;

public interface LibroService {
    LibroDTO crear(LibroDTO dto);
    List<LibroDTO> obtenerTodos();
    LibroDTO obtenerPorId(Long id);
    LibroDTO actualizar(Long id, LibroDTO dto);
    void eliminar(Long id);
    EjemplarDTO agregarEjemplar(Long libroId, String codigoUnico);
    List<EjemplarDTO> obtenerEjemplaresDisponiblesPorIsbn(String isbn);
}