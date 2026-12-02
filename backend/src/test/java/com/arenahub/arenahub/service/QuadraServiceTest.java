package com.arenahub.arenahub.service;

import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import com.arenahub.arenahub.database.models.Quadra;
import com.arenahub.arenahub.database.repository.IQuadraRepository;
import com.arenahub.arenahub.dto.QuadraDto;
import com.arenahub.arenahub.dto.QuadraUpdateDto;
import com.arenahub.arenahub.dto.response.QuadraResponseDto;
import com.arenahub.arenahub.exception.QuadraJaExisteException;
import com.arenahub.arenahub.exception.QuadraNaoEncontradaException;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

public class QuadraServiceTest {

    private IQuadraRepository quadraRepository;
    private QuadraService quadraService;

    @BeforeEach
    void setUp() {
        quadraRepository = mock(IQuadraRepository.class);
        quadraService = new QuadraService(quadraRepository);
    }

    @Test
    @DisplayName("Lista quadras convertendo os resultados para DTO")
    void testGetAllQuadra() {
        Quadra primeira = createQuadra(1L, "Quadra Norte", true);
        Quadra segunda = createQuadra(2L, "Quadra Sul", false);
        when(quadraRepository.findAll()).thenReturn(List.of(primeira, segunda));

        List<QuadraResponseDto> resultado = quadraService.getAllQuadra();

        assertThat(resultado)
                .containsExactly(
                        new QuadraResponseDto(1L, "Quadra Norte", LocalTime.of(8, 0), LocalTime.of(22, 0), true),
                        new QuadraResponseDto(2L, "Quadra Sul", LocalTime.of(8, 0), LocalTime.of(22, 0), false));
        verify(quadraRepository).findAll();
    }

    @Test
    @DisplayName("Busca quadra pelo ID")
    void testGetQuadraById() {
        when(quadraRepository.findById(1L))
                .thenReturn(Optional.of(createQuadra(1L, "Quadra Norte", true)));

        QuadraDto resultado = quadraService.getQuadraById(1L);

        assertThat(resultado)
                .isEqualTo(new QuadraDto("Quadra Norte", LocalTime.of(8, 0), LocalTime.of(22, 0), true));
    }

    @Test
    @DisplayName("Lança exceção ao buscar quadra por ID inexistente")
    void testGetQuadraByIdInexistente() {
        when(quadraRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> quadraService.getQuadraById(99L))
                .isInstanceOf(QuadraNaoEncontradaException.class);
    }

    @Test
    @DisplayName("Busca quadra pelo nome")
    void testGetQuadraByNome() {
        when(quadraRepository.findByNome("Quadra Central"))
                .thenReturn(Optional.of(createQuadra(1L, "Quadra Central", true)));

        QuadraDto resultado = quadraService.getQuadraByNome("Quadra Central");

        assertThat(resultado)
                .isEqualTo(new QuadraDto("Quadra Central", LocalTime.of(8, 0), LocalTime.of(22, 0), true));
    }

    @Test
    @DisplayName("Lança exceção ao buscar quadra por nome inexistente")
    void testGetQuadraByNomeInexistente() {
        when(quadraRepository.findByNome("Quadra inexistente")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> quadraService.getQuadraByNome("Quadra inexistente"))
                .isInstanceOf(QuadraNaoEncontradaException.class);
    }

    @Test
    @DisplayName("Cria quadra quando o nome ainda não está cadastrado")
    void testCreateQuadra() {
        QuadraDto request = new QuadraDto(
                "Quadra Leste", LocalTime.of(7, 0), LocalTime.of(21, 0), true);
        when(quadraRepository.findByNome(request.nome())).thenReturn(Optional.empty());

        quadraService.createQuadra(request);

        ArgumentCaptor<Quadra> captor = ArgumentCaptor.forClass(Quadra.class);
        verify(quadraRepository).save(captor.capture());
        Quadra salva = captor.getValue();
        assertThat(salva.getNome()).isEqualTo(request.nome());
        assertThat(salva.getHoraAbertura()).isEqualTo(request.horaAbertura());
        assertThat(salva.getHoraFechamento()).isEqualTo(request.horaFechamento());
        assertThat(salva.isAtiva()).isTrue();
        assertThat(salva.getCriadaEm()).isNotNull();
    }

    @Test
    @DisplayName("Lança exceção e não salva quadra com nome já cadastrado")
    void testCreateQuadraDuplicada() {
        QuadraDto request = new QuadraDto(
                "Quadra Oeste", LocalTime.of(7, 0), LocalTime.of(21, 0), true);
        when(quadraRepository.findByNome(request.nome()))
                .thenReturn(Optional.of(createQuadra(1L, request.nome(), true)));

        assertThatThrownBy(() -> quadraService.createQuadra(request))
                .isInstanceOf(QuadraJaExisteException.class);
        verify(quadraRepository, never()).save(any(Quadra.class));
    }

    @Test
    @DisplayName("Atualiza os campos informados e mantém os campos nulos")
    void testUpdateQuadra() {
        Quadra quadra = createQuadra(1L, "Quadra antiga", true);
        when(quadraRepository.findById(1L)).thenReturn(Optional.of(quadra));
        QuadraUpdateDto request = new QuadraUpdateDto(
                "Quadra renovada", null, LocalTime.of(23, 0), false);

        quadraService.updateQuadra(request, 1L);

        assertThat(quadra.getNome()).isEqualTo("Quadra renovada");
        assertThat(quadra.getHoraAbertura()).isEqualTo(LocalTime.of(8, 0));
        assertThat(quadra.getHoraFechamento()).isEqualTo(LocalTime.of(23, 0));
        assertThat(quadra.isAtiva()).isFalse();
        verify(quadraRepository).save(quadra);
    }

    @Test
    @DisplayName("Lança exceção ao atualizar quadra inexistente")
    void testUpdateQuadraInexistente() {
        when(quadraRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> quadraService.updateQuadra(new QuadraUpdateDto(null, null, null, null), 99L))
                .isInstanceOf(QuadraNaoEncontradaException.class);
        verify(quadraRepository, never()).save(any(Quadra.class));
    }

    @Test
    @DisplayName("Exclui quadra existente pelo ID")
    void testDeleteQuadra() {
        when(quadraRepository.findById(7L))
                .thenReturn(Optional.of(createQuadra(7L, "Quadra para excluir", true)));

        quadraService.deleteQuadra(7L);

        verify(quadraRepository).deleteById(7L);
    }

    @Test
    @DisplayName("Lança exceção ao excluir quadra inexistente")
    void testDeleteQuadraInexistente() {
        when(quadraRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> quadraService.deleteQuadra(99L))
                .isInstanceOf(QuadraNaoEncontradaException.class);
        verify(quadraRepository, never()).deleteById(anyLong());
    }

    private Quadra createQuadra(long id, String nome, boolean ativa) {
        return Quadra.builder()
                .idQuadra(id)
                .nome(nome)
                .horaAbertura(LocalTime.of(8, 0))
                .horaFechamento(LocalTime.of(22, 0))
                .ativa(ativa)
                .build();
    }
}
