package com.arenahub.arenahub.database.repository;

import java.util.List;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.enums.TipoCliente;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
public class IClienteRepositoryTest {

    @Autowired
    IClienteRepository clienteRepository;

    @Test
    @DisplayName("Verifica se existe cliente pelo nome e tipo")
    void testExistsByNomeAndTipo() {
        createCliente("Ana Silva", TipoCliente.ALUNO);

        assertThat(clienteRepository.existsByNomeAndTipo("Ana Silva", TipoCliente.ALUNO)).isTrue();
        assertThat(clienteRepository.existsByNomeAndTipo("Ana Silva", TipoCliente.AVULSO)).isFalse();
        assertThat(clienteRepository.existsByNomeAndTipo("Ana", TipoCliente.ALUNO)).isFalse();
    }

    @Test
    @DisplayName("Busca cliente pelo ID e tipo")
    void testFindByIdClienteAndTipo() {
        Cliente cliente = createCliente("Bruno Costa", TipoCliente.ALUNO);

        var encontrado = clienteRepository.findByIdClienteAndTipo(cliente.getIdCliente(), TipoCliente.ALUNO);
        var tipoDiferente = clienteRepository.findByIdClienteAndTipo(cliente.getIdCliente(), TipoCliente.AVULSO);

        assertThat(encontrado).isPresent();
        assertThat(encontrado.orElseThrow().getNome()).isEqualTo("Bruno Costa");
        assertThat(tipoDiferente).isEmpty();
    }

    @Test
    @DisplayName("Busca clientes pelo nome ignorando maiúsculas e ordena pelo tipo")
    void testFindByNomeIgnoreCaseOrderByTipo() {
        createCliente("Camila Souza", TipoCliente.AVULSO);
        createCliente("camila souza", TipoCliente.ALUNO);
        createCliente("Daniel Lima", TipoCliente.ALUNO);

        List<Cliente> encontrados = clienteRepository.findByNomeIgnoreCaseOrderByTipo("CAMILA SOUZA");

        assertThat(encontrados)
                .extracting(Cliente::getNome)
                .containsExactly("camila souza", "Camila Souza");
        assertThat(encontrados)
                .extracting(Cliente::getTipo)
                .containsExactly(TipoCliente.ALUNO, TipoCliente.AVULSO);
    }

    @Test
    @DisplayName("Lista clientes de um tipo em ordem alfabética")
    void testFindByTipoOrderByNomeAsc() {
        createCliente("Marina", TipoCliente.ALUNO);
        createCliente("Alice", TipoCliente.ALUNO);
        createCliente("Bianca", TipoCliente.ALUNO);
        createCliente("Avulso", TipoCliente.AVULSO);

        List<Cliente> alunos = clienteRepository.findByTipoOrderByNomeAsc(TipoCliente.ALUNO);

        assertThat(alunos)
                .extracting(Cliente::getNome)
                .containsExactly("Alice", "Bianca", "Marina");
        assertThat(alunos).allMatch(cliente -> cliente.getTipo() == TipoCliente.ALUNO);
    }

    @Test
    @DisplayName("Busca cliente pelo ID e tipo com bloqueio pessimista")
    void testFindComBloqueioByIdClienteAndTipo() {
        Cliente cliente = createCliente("Diego Alves", TipoCliente.ALUNO);

        var encontrado = clienteRepository.findComBloqueioByIdClienteAndTipo(
                cliente.getIdCliente(), TipoCliente.ALUNO);
        var tipoDiferente = clienteRepository.findComBloqueioByIdClienteAndTipo(
                cliente.getIdCliente(), TipoCliente.AVULSO);

        assertThat(encontrado).isPresent();
        assertThat(encontrado.orElseThrow().getNome()).isEqualTo("Diego Alves");
        assertThat(tipoDiferente).isEmpty();
    }

    private Cliente createCliente(String nome, TipoCliente tipo) {
        return clienteRepository.saveAndFlush(Cliente.builder()
                .nome(nome)
                .tipo(tipo)
                .build());
    }
}
