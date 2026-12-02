package com.arenahub.arenahub.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record DarBaixaRequestDto(
        @NotBlank(message = "Descreva a reposição combinada com o aluno.")
        @Size(max = 255, message = "A observação deve ter no máximo 255 caracteres.")
        String observacao) {
}
