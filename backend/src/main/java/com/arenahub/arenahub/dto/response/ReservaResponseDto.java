package com.arenahub.arenahub.dto.response;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import com.arenahub.arenahub.database.models.enums.EtiquetaReserva;
import com.arenahub.arenahub.database.models.enums.StatusReserva;
import com.fasterxml.jackson.annotation.JsonFormat;

public record ReservaResponseDto(
        long idReserva,
        long idQuadra,
        String nomeQuadra,
        LocalDate data,
        @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "HH:mm") LocalTime horaInicio,
        @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "HH:mm") LocalTime horaFim,
        String nomeCliente,
        StatusReserva situacao,
        EtiquetaReserva etiqueta,
        String nomeGestor,
        LocalDateTime criadaEm,
        LocalDateTime canceladaEm) {
}
