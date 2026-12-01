package com.arenahub.arenahub.controller;

import java.time.LocalDate;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.arenahub.arenahub.dto.response.DisponibilidadeResponseDto;
import com.arenahub.arenahub.service.ReservaService;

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
}
