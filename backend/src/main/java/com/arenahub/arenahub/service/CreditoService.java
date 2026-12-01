package com.arenahub.arenahub.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.MovimentacaoCredito;
import com.arenahub.arenahub.database.models.enums.TipoCliente;
import com.arenahub.arenahub.database.repository.IClienteRepository;
import com.arenahub.arenahub.database.repository.IMovimentacaoCreditoRepository;
import com.arenahub.arenahub.dto.response.AlunoCreditosResponseDto;
import com.arenahub.arenahub.dto.response.AlunoResumoResponseDto;
import com.arenahub.arenahub.dto.response.MovimentacaoCreditoResponseDto;
import com.arenahub.arenahub.exception.AlunoNaoEncontradoException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CreditoService {

    private static final short SALDO_MINIMO = 0;
    private static final short SALDO_MAXIMO = 2;

    private final IClienteRepository clienteRepository;
    private final IMovimentacaoCreditoRepository movimentacaoCreditoRepository;

    /** Lista só os alunos, em ordem alfabética, com o saldo (RF-012). */
    public List<AlunoResumoResponseDto> listarAlunos() {
        return clienteRepository.findByTipoOrderByNomeAsc(TipoCliente.ALUNO).stream()
                .map(this::toResumoDto)
                .toList();
    }

    /** Saldo e histórico do aluno, indicando o que é permitido (RF-012, RN-001, RN-003). */
    public AlunoCreditosResponseDto consultarCreditos(long idCliente) {
        Cliente aluno = clienteRepository.findByIdClienteAndTipo(idCliente, TipoCliente.ALUNO)
                .orElseThrow(() -> new AlunoNaoEncontradoException(idCliente));

        return new AlunoCreditosResponseDto(
                aluno.getIdCliente(),
                aluno.getNome(),
                aluno.getSaldoCreditos(),
                aluno.getSaldoCreditos() < SALDO_MAXIMO,
                aluno.getSaldoCreditos() > SALDO_MINIMO,
                buscarHistorico(aluno));
    }

    private List<MovimentacaoCreditoResponseDto> buscarHistorico(Cliente aluno) {
        return movimentacaoCreditoRepository
                .findByIdClienteOrderByRegistradaEmDescIdMovimentacaoDesc(aluno).stream()
                .map(this::toMovimentacaoDto)
                .toList();
    }

    private AlunoResumoResponseDto toResumoDto(Cliente aluno) {
        return new AlunoResumoResponseDto(
                aluno.getIdCliente(),
                aluno.getNome(),
                aluno.getSaldoCreditos());
    }

    private MovimentacaoCreditoResponseDto toMovimentacaoDto(MovimentacaoCredito movimentacao) {
        return new MovimentacaoCreditoResponseDto(
                movimentacao.getIdMovimentacao(),
                movimentacao.getTipo(),
                movimentacao.getMotivo(),
                movimentacao.getObservacao(),
                movimentacao.getSaldoAntes(),
                movimentacao.getSaldoDepois(),
                movimentacao.getRegistradaEm());
    }
}
