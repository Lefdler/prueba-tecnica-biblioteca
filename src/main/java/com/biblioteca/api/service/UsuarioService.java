package com.biblioteca.api.service;

import com.biblioteca.api.dto.UsuarioDTO;
import java.util.List;

public interface UsuarioService {
    UsuarioDTO crear(UsuarioDTO dto);
    List<UsuarioDTO> obtenerTodos();
    UsuarioDTO obtenerPorId(Long id);
    UsuarioDTO actualizar(Long id, UsuarioDTO dto);
    void eliminar(Long id);
}