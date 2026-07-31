package com.biblioteca.api.dto;

import java.time.LocalDate;

public record PrestamoRequestDTO(
        Long usuarioId,
        Long ejemplarId,
        LocalDate fechaPrestamo,
        LocalDate fechaDevolucion
) {}