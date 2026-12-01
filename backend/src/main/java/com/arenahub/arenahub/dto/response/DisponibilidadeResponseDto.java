package com.arenahub.arenahub.dto.response;

import java.time.LocalDate;
import java.util.List;

public record DisponibilidadeResponseDto(
        LocalDate data,
        LocalDate hoje,
        List<QuadraDisponibilidadeResponseDto> quadras) {
}
