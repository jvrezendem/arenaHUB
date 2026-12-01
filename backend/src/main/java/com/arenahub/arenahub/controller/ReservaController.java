package com.arenahub.arenahub.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.dto.request.ReservaRequestDto;
import com.arenahub.arenahub.dto.request.ReservaUpdateRequestDto;
import com.arenahub.arenahub.dto.response.DisponibilidadeResponseDto;
import com.arenahub.arenahub.dto.response.ReservaResponseDto;
import com.arenahub.arenahub.service.ReservaService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/v1/reserva")
public class ReservaController {

    private final ReservaService reservaService;

    @GetMapping("/disponibilidade")
    public ResponseEntity<DisponibilidadeResponseDto> consultarDisponibilidade(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        return new ResponseEntity<>(reservaService.consultarDisponibilidade(data), HttpStatus.OK);
    }

    @GetMapping("/getAll")
    public ResponseEntity<List<ReservaResponseDto>> getAll(
            @RequestParam(defaultValue = "false") boolean historico) {
        return new ResponseEntity<>(reservaService.getAllReserva(historico), HttpStatus.OK);
    }

    @GetMapping("/getById/{id}")
    public ResponseEntity<ReservaResponseDto> getById(@PathVariable long id) {
        return new ResponseEntity<>(reservaService.getReservaById(id), HttpStatus.OK);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<ReservaResponseDto> updateReserva(
            @PathVariable long id,
            @RequestBody @Valid ReservaUpdateRequestDto requestDto) {
        return new ResponseEntity<>(reservaService.updateReserva(requestDto, id), HttpStatus.OK);
    }

    @PutMapping("/cancel/{id}")
    public ResponseEntity<String> cancelReserva(@PathVariable long id) {
        reservaService.cancelReserva(id);
        return new ResponseEntity<>("Reserva cancelada com sucesso!", HttpStatus.OK);
    }

    @PostMapping("/create")
    public ResponseEntity<ReservaResponseDto> createReserva(
            @RequestBody @Valid ReservaRequestDto requestDto,
            @AuthenticationPrincipal Gestor gestor) {
        return new ResponseEntity<>(reservaService.createReserva(requestDto, gestor), HttpStatus.CREATED);
    }
}
