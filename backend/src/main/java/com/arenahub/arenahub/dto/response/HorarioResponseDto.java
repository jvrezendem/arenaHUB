package com.arenahub.arenahub.dto.response;

import java.time.LocalTime;

import com.arenahub.arenahub.database.models.enums.SituacaoHorario;
import com.fasterxml.jackson.annotation.JsonFormat;

public record HorarioResponseDto(
        @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "HH:mm") LocalTime horaInicio,
        @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "HH:mm") LocalTime horaFim,
        SituacaoHorario situacao,
        boolean reservavel) {
}
