package com.biblioteca.api.service;

import com.biblioteca.api.dto.PrestamoRequestDTO;
import com.biblioteca.api.dto.PrestamoResponseDTO;
import java.util.List;

public interface PrestamoService {
    PrestamoResponseDTO registrarPrestamo(PrestamoRequestDTO request);
    List<PrestamoResponseDTO> listarPorUsuario(Long usuarioId);
    List<PrestamoResponseDTO> listarPorLibro(Long libroId);
}
