package com.arenahub.arenahub.database.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.database.models.MovimentacaoCredito;
import com.arenahub.arenahub.database.models.enums.TipoCliente;
import com.arenahub.arenahub.database.models.enums.TipoMovimentacaoCredito;
import com.arenahub.arenahub.database.models.enums.UserRoles;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
public class IMovimentacaoCreditoRepositoryTest {

    @Autowired
    IMovimentacaoCreditoRepository movimentacaoCreditoRepository;

    @Autowired
    IClienteRepository clienteRepository;

    @Autowired
    IGestorRepository gestorRepository;

    @Test
    @DisplayName("Lista movimentações do cliente por data e ID em ordem decrescente")
    void testFindByIdClienteOrderByRegistradaEmDescIdMovimentacaoDesc() {
        Cliente cliente = createCliente("Ana Silva");
        Cliente outroCliente = createCliente("Bruno Costa");
        Gestor gestor = createGestor();

        MovimentacaoCredito maisAntiga = createMovimentacao(
                cliente, gestor, LocalDateTime.of(2026, 5, 10, 9, 0));
        MovimentacaoCredito primeiraNaData = createMovimentacao(
                cliente, gestor, LocalDateTime.of(2026, 5, 11, 9, 0));
        MovimentacaoCredito segundaNaData = createMovimentacao(
                cliente, gestor, LocalDateTime.of(2026, 5, 11, 9, 0));
        createMovimentacao(outroCliente, gestor, LocalDateTime.of(2026, 5, 12, 9, 0));

        List<MovimentacaoCredito> movimentacoes = movimentacaoCreditoRepository
                .findByIdClienteOrderByRegistradaEmDescIdMovimentacaoDesc(cliente);

        assertThat(movimentacoes)
                .extracting(MovimentacaoCredito::getIdMovimentacao)
                .containsExactly(
                        segundaNaData.getIdMovimentacao(),
                        primeiraNaData.getIdMovimentacao(),
                        maisAntiga.getIdMovimentacao());
        assertThat(movimentacoes)
                .extracting(MovimentacaoCredito::getIdCliente)
                .containsOnly(cliente);
    }

    private Cliente createCliente(String nome) {
        return clienteRepository.saveAndFlush(Cliente.builder()
                .nome(nome)
                .tipo(TipoCliente.ALUNO)
                .build());
    }

    private Gestor createGestor() {
        return gestorRepository.saveAndFlush(Gestor.builder()
                .nome("Gestor de teste")
                .email("gestor@example.com")
                .senhaHash("hash")
                .role(UserRoles.GESTOR)
                .build());
    }

    private MovimentacaoCredito createMovimentacao(
            Cliente cliente, Gestor gestor, LocalDateTime registradaEm) {
        return movimentacaoCreditoRepository.saveAndFlush(MovimentacaoCredito.builder()
                .idCliente(cliente)
                .idGestor(gestor)
                .tipo(TipoMovimentacaoCredito.LIBERACAO)
                .saldoAntes((short) 0)
                .saldoDepois((short) 1)
                .registradaEm(registradaEm)
                .build());
    }
}
