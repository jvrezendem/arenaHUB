package com.arenahub.arenahub.service;

import org.springframework.stereotype.Service;

import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.dto.response.GestorResponseDto;

@Service
public class GestorService {

    public GestorResponseDto consultarGestorLogado(Gestor gestor) {
        return new GestorResponseDto(gestor.getNome(), gestor.getEmail());
    }
}
