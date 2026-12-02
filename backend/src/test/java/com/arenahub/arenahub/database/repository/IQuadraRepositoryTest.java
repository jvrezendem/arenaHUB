package com.arenahub.arenahub.database.repository;

import java.time.LocalTime;
import java.util.List;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import com.arenahub.arenahub.database.models.Quadra;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
public class IQuadraRepositoryTest {

    @Autowired
    IQuadraRepository quadraRepository;

    @Test
    @DisplayName("Lista quadras ativas em ordem crescente de ID")
    void testFindByAtivaTrueOrderByIdQuadraAsc() {
        Quadra primeiraAtiva = createQuadra("Quadra A", true);
        createQuadra("Quadra inativa", false);
        Quadra segundaAtiva = createQuadra("Quadra B", true);

        List<Quadra> quadrasAtivas = quadraRepository.findByAtivaTrueOrderByIdQuadraAsc();

        assertThat(quadrasAtivas)
                .extracting(Quadra::getIdQuadra)
                .containsExactly(primeiraAtiva.getIdQuadra(), segundaAtiva.getIdQuadra());
        assertThat(quadrasAtivas).allMatch(Quadra::isAtiva);
    }

    @Test
    @DisplayName("Busca quadra pelo nome")
    void testFindByNome() {
        createQuadra("Areia Central", true);

        var encontrada = quadraRepository.findByNome("Areia Central");
        var inexistente = quadraRepository.findByNome("Quadra inexistente");

        assertThat(encontrada).isPresent();
        assertThat(encontrada.orElseThrow().isAtiva()).isTrue();
        assertThat(inexistente).isEmpty();
    }

    @Test
    @DisplayName("Busca quadra pelo ID com bloqueio pessimista")
    void testFindComBloqueioByIdQuadra() {
        Quadra quadra = createQuadra("Areia Norte", true);

        var encontrada = quadraRepository.findComBloqueioByIdQuadra(quadra.getIdQuadra());
        var inexistente = quadraRepository.findComBloqueioByIdQuadra(-1L);

        assertThat(encontrada).isPresent();
        assertThat(encontrada.orElseThrow().getNome()).isEqualTo("Areia Norte");
        assertThat(inexistente).isEmpty();
    }

    private Quadra createQuadra(String nome, boolean ativa) {
        return quadraRepository.saveAndFlush(Quadra.builder()
                .nome(nome)
                .horaAbertura(LocalTime.of(8, 0))
                .horaFechamento(LocalTime.of(22, 0))
                .ativa(ativa)
                .build());
    }
}
