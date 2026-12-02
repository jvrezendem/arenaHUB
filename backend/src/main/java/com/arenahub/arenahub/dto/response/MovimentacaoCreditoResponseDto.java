package com.arenahub.arenahub.dto.response;

import java.time.LocalDateTime;

import com.arenahub.arenahub.database.models.enums.TipoMovimentacaoCredito;

public record MovimentacaoCreditoResponseDto(
    long idMovimentacao,
    TipoMovimentacaoCredito tipo,
    String motivo, 
    String observacao,
    short saldoAntes,
    short saldoDepois,
    LocalDateTime registradaEm
) {

}
