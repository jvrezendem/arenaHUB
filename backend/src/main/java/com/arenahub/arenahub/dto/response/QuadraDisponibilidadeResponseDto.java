package com.arenahub.arenahub.dto.response;

import java.util.List;

public record QuadraDisponibilidadeResponseDto(
        long idQuadra,
        String nome,
        List<HorarioResponseDto> horarios) {
}
