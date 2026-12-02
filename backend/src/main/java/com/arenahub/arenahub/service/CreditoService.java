package com.arenahub.arenahub.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.database.models.MovimentacaoCredito;
import com.arenahub.arenahub.database.models.enums.MotivoLiberacao;
import com.arenahub.arenahub.database.models.enums.TipoCliente;
import com.arenahub.arenahub.database.models.enums.TipoMovimentacaoCredito;
import com.arenahub.arenahub.database.repository.IClienteRepository;
import com.arenahub.arenahub.database.repository.IMovimentacaoCreditoRepository;
import com.arenahub.arenahub.dto.request.DarBaixaRequestDto;
import com.arenahub.arenahub.dto.request.LiberarCreditoRequestDto;
import com.arenahub.arenahub.dto.response.AlunoCreditosResponseDto;
import com.arenahub.arenahub.dto.response.AlunoResumoResponseDto;
import com.arenahub.arenahub.dto.response.MovimentacaoCreditoResponseDto;
import com.arenahub.arenahub.exception.AlunoNaoEncontradoException;
import com.arenahub.arenahub.exception.SaldoMaximoAtingidoException;
import com.arenahub.arenahub.exception.SemCreditoException;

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

    @Transactional
    public MovimentacaoCreditoResponseDto liberarCredito(long idCliente, LiberarCreditoRequestDto requestDto,
            Gestor gestor) {
        Cliente aluno = buscarAlunoParaAtualizar(idCliente);

        if (aluno.getSaldoCreditos() >= SALDO_MAXIMO) {
            throw new SaldoMaximoAtingidoException(aluno.getNome(), SALDO_MAXIMO);
        }

        MovimentacaoCredito liberacao = iniciarMovimentacao(aluno, gestor, TipoMovimentacaoCredito.LIBERACAO, 1)
                .motivo(requestDto.motivo().getDescricao())
                .observacao(extrairObservacao(requestDto))
                .build();

        return registrar(aluno, liberacao);
    }

    @Transactional
    public MovimentacaoCreditoResponseDto darBaixa(long idCliente, DarBaixaRequestDto requestDto, Gestor gestor) {
        Cliente aluno = buscarAlunoParaAtualizar(idCliente);

        if (aluno.getSaldoCreditos() <= SALDO_MINIMO) {
            throw new SemCreditoException(aluno.getNome());
        }

        MovimentacaoCredito baixa = iniciarMovimentacao(aluno, gestor, TipoMovimentacaoCredito.BAIXA, -1)
                .observacao(requestDto.observacao().strip())
                .build();

        return registrar(aluno, baixa);
    }

    private Cliente buscarAlunoParaAtualizar(long idCliente) {
        return clienteRepository.findComBloqueioByIdClienteAndTipo(idCliente, TipoCliente.ALUNO)
                .orElseThrow(() -> new AlunoNaoEncontradoException(idCliente));
    }

    private MovimentacaoCredito.MovimentacaoCreditoBuilder iniciarMovimentacao(Cliente aluno, Gestor gestor,
            TipoMovimentacaoCredito tipo, int variacao) {
        short saldoAntes = aluno.getSaldoCreditos();

        return MovimentacaoCredito.builder()
                .idCliente(aluno)
                .idGestor(gestor)
                .tipo(tipo)
                .saldoAntes(saldoAntes)
                .saldoDepois((short) (saldoAntes + variacao))
                .registradaEm(LocalDateTime.now());
    }

    private MovimentacaoCreditoResponseDto registrar(Cliente aluno, MovimentacaoCredito movimentacao) {
        MovimentacaoCredito registrada = movimentacaoCreditoRepository.save(movimentacao);
        aluno.setSaldoCreditos(registrada.getSaldoDepois());

        return toMovimentacaoDto(registrada);
    }

    private String extrairObservacao(LiberarCreditoRequestDto requestDto) {
        boolean permiteObservacao = requestDto.motivo() == MotivoLiberacao.OUTRO_MOTIVO_COMBINADO;

        if (!permiteObservacao || requestDto.observacao() == null || requestDto.observacao().isBlank()) {
            return null;
        }

        return requestDto.observacao().strip();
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
