package com.arenahub.arenahub.database.models.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum MotivoLiberacao {
    CANCELOU_NO_PRAZO("Cancelou a aula dentro do prazo"),
    AULA_CANCELADA_PELA_ARENA("Aula cancelada pela arena"),
    OUTRO_MOTIVO_COMBINADO("Outro motivo combinado");

    private final String descricao;
}
