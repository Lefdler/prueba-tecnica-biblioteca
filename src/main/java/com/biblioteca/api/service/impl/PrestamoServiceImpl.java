package com.biblioteca.api.service.impl;

import com.biblioteca.api.dto.PrestamoRequestDTO;
import com.biblioteca.api.dto.PrestamoResponseDTO;
import com.biblioteca.api.exception.BusinessRuleException;
import com.biblioteca.api.exception.ResourceNotFoundException;
import com.biblioteca.api.model.*;
import com.biblioteca.api.repository.EjemplarRepository;
import com.biblioteca.api.repository.PrestamoRepository;
import com.biblioteca.api.repository.UsuarioRepository;
import com.biblioteca.api.service.PrestamoService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class PrestamoServiceImpl implements PrestamoService {

    private final PrestamoRepository prestamoRepository;
    private final UsuarioRepository usuarioRepository;
    private final EjemplarRepository ejemplarRepository;

    public PrestamoServiceImpl(PrestamoRepository prestamoRepository,
                               UsuarioRepository usuarioRepository,
                               EjemplarRepository ejemplarRepository) {
        this.prestamoRepository = prestamoRepository;
        this.usuarioRepository = usuarioRepository;
        this.ejemplarRepository = ejemplarRepository;
    }

    @Override
    @Transactional
    public PrestamoResponseDTO registrarPrestamo(PrestamoRequestDTO request) {
        Usuario usuario = usuarioRepository.findById(request.usuarioId())
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        Ejemplar ejemplar = ejemplarRepository.findById(request.ejemplarId())
                .orElseThrow(() -> new ResourceNotFoundException("Ejemplar no encontrado"));

        if (!ejemplar.getDisponible()) {
            throw new BusinessRuleException("El ejemplar no esta disponible para prestamo");
        }

        boolean tienePrestamoActivo = prestamoRepository.existsByUsuarioIdAndEstadoPrestamoIn(
                usuario.getId(),
                List.of(EstadoPrestamo.ACTIVO, EstadoPrestamo.VENCIDO)
        );

        if (tienePrestamoActivo) {
            throw new BusinessRuleException("El usuario ya tiene un prestamo activo o vencido pendiente");
        }

        EstadoPrestamo estadoInicial = calcularEstado(request.fechaPrestamo(), request.fechaDevolucion());

        Prestamo prestamo = new Prestamo();
        prestamo.setUsuario(usuario);
        prestamo.setEjemplar(ejemplar);
        prestamo.setFechaPrestamo(request.fechaPrestamo());
        prestamo.setFechaDevolucion(request.fechaDevolucion());
        prestamo.setEstadoPrestamo(estadoInicial);

        ejemplar.setDisponible(false);
        ejemplarRepository.save(ejemplar);

        Prestamo guardado = prestamoRepository.save(prestamo);
        return mapToResponseDTO(guardado);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PrestamoResponseDTO> listarPorUsuario(Long usuarioId) {
        return prestamoRepository.findByUsuarioId(usuarioId).stream()
                .map(this::actualizarYConvertir)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PrestamoResponseDTO> listarPorLibro(Long libroId) {
        return prestamoRepository.findByEjemplarLibroId(libroId).stream()
                .map(this::actualizarYConvertir)
                .toList();
    }

    private PrestamoResponseDTO actualizarYConvertir(Prestamo prestamo) {
        if (prestamo.getEstadoPrestamo() != EstadoPrestamo.DEVUELTO) {
            EstadoPrestamo estadoCalculado = calcularEstado(prestamo.getFechaPrestamo(), prestamo.getFechaDevolucion());
            if (estadoCalculado != prestamo.getEstadoPrestamo()) {
                prestamo.setEstadoPrestamo(estadoCalculado);
                prestamoRepository.save(prestamo);
            }
        }
        return mapToResponseDTO(prestamo);
    }

    private EstadoPrestamo calcularEstado(LocalDate fechaPrestamo, LocalDate fechaDevolucion) {
        LocalDate hoy = LocalDate.now();
        if (hoy.isAfter(fechaDevolucion)) {
            return EstadoPrestamo.VENCIDO;
        }
        return EstadoPrestamo.ACTIVO;
    }

    private PrestamoResponseDTO mapToResponseDTO(Prestamo p) {
        return new PrestamoResponseDTO(
                p.getId(),
                p.getFechaPrestamo(),
                p.getFechaDevolucion(),
                p.getEstadoPrestamo(),
                p.getUsuario().getId(),
                p.getUsuario().getNombre() + " " + p.getUsuario().getApellido(),
                p.getEjemplar().getId(),
                p.getEjemplar().getLibro().getTitulo()
        );
    }
}