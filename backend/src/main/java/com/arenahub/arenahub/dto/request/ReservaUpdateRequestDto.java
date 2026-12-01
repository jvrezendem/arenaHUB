package com.arenahub.arenahub.dto.request;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.validation.constraints.NotNull;

public record ReservaUpdateRequestDto(
        @NotNull(message = "Escolha a quadra.") Long idQuadra,

        @NotNull(message = "Escolha a data.") LocalDate data,

        @NotNull(message = "Escolha o horário.") LocalTime horaInicio) {
}
