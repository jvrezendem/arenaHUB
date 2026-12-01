package com.arenahub.arenahub.dto.response;

import java.util.List;

public record AlunoCreditosResponseDto(
    long idCliente,
    String nome,
    short saldoCreditos,
    boolean podeLiberar,
    boolean podeDarBaixa,
    List<MovimentacaoCreditoResponseDto> historico
) {

}
