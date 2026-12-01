package com.arenahub.arenahub.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.dto.response.GestorResponseDto;
import com.arenahub.arenahub.service.GestorService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/v1/gestor")
public class GestorController {

    private final GestorService gestorService;

    @GetMapping("/me")
    public ResponseEntity<GestorResponseDto> consultarGestorLogado(@AuthenticationPrincipal Gestor gestor) {
        return new ResponseEntity<>(gestorService.consultarGestorLogado(gestor), HttpStatus.OK);
    }
}
