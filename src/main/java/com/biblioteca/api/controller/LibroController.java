package com.biblioteca.api.controller;

import com.biblioteca.api.dto.EjemplarDTO;
import com.biblioteca.api.dto.LibroDTO;
import com.biblioteca.api.service.LibroService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/libros")
public class LibroController {

    private final LibroService libroService;

    public LibroController(LibroService libroService) {
        this.libroService = libroService;
    }

    @PostMapping
    public ResponseEntity<LibroDTO> crear(@RequestBody LibroDTO dto) {
        return new ResponseEntity<>(libroService.crear(dto), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<LibroDTO>> obtenerTodos() {
        return ResponseEntity.ok(libroService.obtenerTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<LibroDTO> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(libroService.obtenerPorId(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LibroDTO> actualizar(@PathVariable Long id, @RequestBody LibroDTO dto) {
        return ResponseEntity.ok(libroService.actualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        libroService.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/ejemplares")
    public ResponseEntity<EjemplarDTO> agregarEjemplar(@PathVariable Long id, @RequestParam String codigoUnico) {
        return new ResponseEntity<>(libroService.agregarEjemplar(id, codigoUnico), HttpStatus.CREATED);
    }

    @GetMapping("/ejemplares/disponibles")
    public ResponseEntity<List<EjemplarDTO>> obtenerDisponiblesPorIsbn(@RequestParam String isbn) {
        return ResponseEntity.ok(libroService.obtenerEjemplaresDisponiblesPorIsbn(isbn));
    }
}