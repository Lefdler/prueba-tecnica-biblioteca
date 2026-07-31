package com.biblioteca.api.dto;

import java.time.LocalDate;

public record UsuarioDTO(
        Long id,
        String nombre,
        String apellido,
        String email,
        LocalDate fechaNacimiento
) {}