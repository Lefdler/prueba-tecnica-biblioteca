package com.biblioteca.api.dto;

import com.biblioteca.api.model.EstadoPrestamo;
import java.time.LocalDate;

public record PrestamoResponseDTO(
        Long id,
        LocalDate fechaPrestamo,
        LocalDate fechaDevolucion,
        EstadoPrestamo estadoPrestamo,
        Long usuarioId,
        String usuarioNombre,
        Long ejemplarId,
        String libroTitulo
) {}