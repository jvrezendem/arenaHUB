package com.arenahub.arenahub.dto.request;

import com.arenahub.arenahub.database.models.enums.MotivoLiberacao;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record LiberarCreditoRequestDto(
        @NotNull(message = "Escolha um motivo para liberar o crédito.")
        MotivoLiberacao motivo,

        @Size(max = 255, message = "A observação deve ter no máximo 255 caracteres.")
        String observacao) {
}
