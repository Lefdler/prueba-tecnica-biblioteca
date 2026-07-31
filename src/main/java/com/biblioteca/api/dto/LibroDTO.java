package com.biblioteca.api.dto;

import java.time.LocalDate;

public record LibroDTO(
        Long id,
        String titulo,
        String isbn,
        String edicion,
        LocalDate fechaPublicacion,
        String autor
) {}