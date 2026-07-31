package com.biblioteca.api.dto;

public record EjemplarDTO(
        Long id,
        String codigoUnico,
        Boolean disponible,
        Long libroId
) {}