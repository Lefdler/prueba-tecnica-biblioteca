package com.biblioteca.api.service.impl;

import com.biblioteca.api.dto.EjemplarDTO;
import com.biblioteca.api.dto.LibroDTO;
import com.biblioteca.api.exception.BusinessRuleException;
import com.biblioteca.api.exception.ResourceNotFoundException;
import com.biblioteca.api.model.Ejemplar;
import com.biblioteca.api.model.Libro;
import com.biblioteca.api.repository.EjemplarRepository;
import com.biblioteca.api.repository.LibroRepository;
import com.biblioteca.api.service.LibroService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class LibroServiceImpl implements LibroService {

    private final LibroRepository libroRepository;
    private final EjemplarRepository ejemplarRepository;

    public LibroServiceImpl(LibroRepository libroRepository, EjemplarRepository ejemplarRepository) {
        this.libroRepository = libroRepository;
        this.ejemplarRepository = ejemplarRepository;
    }

    @Override
    @Transactional
    public LibroDTO crear(LibroDTO dto) {
        if (libroRepository.existsByIsbn(dto.isbn())) {
            throw new BusinessRuleException("El ISBN ya existe.");
        }
        Libro libro = new Libro();
        libro.setTitulo(dto.titulo());
        libro.setIsbn(dto.isbn());
        libro.setEdicion(dto.edicion());
        libro.setFechaPublicacion(dto.fechaPublicacion());
        libro.setAutor(dto.autor());

        return mapToDTO(libroRepository.save(libro));
    }

    @Override
    @Transactional(readOnly = true)
    public List<LibroDTO> obtenerTodos() {
        return libroRepository.findAll().stream().map(this::mapToDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public LibroDTO obtenerPorId(Long id) {
        Libro libro = libroRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Libro no encontrado con id: " + id));
        return mapToDTO(libro);
    }

    @Override
    @Transactional
    public LibroDTO actualizar(Long id, LibroDTO dto) {
        Libro libro = libroRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Libro no encontrado con id: " + id));

        if (!libro.getIsbn().equals(dto.isbn()) && libroRepository.existsByIsbn(dto.isbn())) {
            throw new BusinessRuleException("El ISBN ya esta registrado en otro libro.");
        }

        libro.setTitulo(dto.titulo());
        libro.setIsbn(dto.isbn());
        libro.setEdicion(dto.edicion());
        libro.setFechaPublicacion(dto.fechaPublicacion());
        libro.setAutor(dto.autor());

        return mapToDTO(libroRepository.save(libro));
    }

    @Override
    @Transactional
    public void eliminar(Long id) {
        if (!libroRepository.existsById(id)) {
            throw new ResourceNotFoundException("Libro no encontrado con id: " + id);
        }
        libroRepository.deleteById(id);
    }

    @Override
    @Transactional
    public EjemplarDTO agregarEjemplar(Long libroId, String codigoUnico) {
        Libro libro = libroRepository.findById(libroId)
                .orElseThrow(() -> new ResourceNotFoundException("Libro no encontrado con id: " + libroId));

        Ejemplar ejemplar = new Ejemplar();
        ejemplar.setCodigoUnico(codigoUnico);
        ejemplar.setDisponible(true);
        ejemplar.setLibro(libro);

        Ejemplar guardado = ejemplarRepository.save(ejemplar);
        return new EjemplarDTO(guardado.getId(), guardado.getCodigoUnico(), guardado.getDisponible(), libro.getId());
    }

    @Override
    @Transactional(readOnly = true)
    public List<EjemplarDTO> obtenerEjemplaresDisponiblesPorIsbn(String isbn) {
        return ejemplarRepository.findByLibroIsbnAndDisponibleTrue(isbn)
                .stream()
                .map(e -> new EjemplarDTO(e.getId(), e.getCodigoUnico(), e.getDisponible(), e.getLibro().getId()))
                .toList();
    }

    private LibroDTO mapToDTO(Libro l) {
        return new LibroDTO(l.getId(), l.getTitulo(), l.getIsbn(), l.getEdicion(), l.getFechaPublicacion(), l.getAutor());
    }
}