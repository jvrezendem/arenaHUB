package com.arenahub.arenahub.dto.request;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ReservaRequestDto(
        @NotNull(message = "Escolha a quadra.") Long idQuadra,

        @NotNull(message = "Escolha a data.") LocalDate data,

        @NotNull(message = "Escolha o horário.") LocalTime horaInicio,

        @NotBlank(message = "Informe o nome para confirmar a reserva.")
        @Size(max = 255, message = "O nome deve ter no máximo 255 caracteres.")
        String nomeCliente) {
}
