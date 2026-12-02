package com.arenahub.arenahub.database.repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.database.models.Quadra;
import com.arenahub.arenahub.database.models.Reserva;
import com.arenahub.arenahub.database.models.enums.StatusReserva;
import com.arenahub.arenahub.database.models.enums.TipoCliente;
import com.arenahub.arenahub.database.models.enums.UserRoles;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
public class IReservaRepositoryTest {

    @Autowired
    IReservaRepository reservaRepository;

    @Autowired
    IQuadraRepository quadraRepository;

    @Autowired
    IClienteRepository clienteRepository;

    @Autowired
    IGestorRepository gestorRepository;

    @Test
    @DisplayName("Busca reservas pela data e situação")
    void testFindByDataAndSituacao() {
        LocalDate data = LocalDate.of(2026, 6, 10);
        Quadra quadra = createQuadra("Quadra A");
        Cliente cliente = createCliente("Ana Silva");
        Gestor gestor = createGestor();
        Reserva primeira = createReserva(quadra, cliente, gestor, data, LocalTime.of(9, 0), StatusReserva.ATIVA);
        Reserva segunda = createReserva(quadra, cliente, gestor, data, LocalTime.of(10, 0), StatusReserva.ATIVA);
        createReserva(quadra, cliente, gestor, data, LocalTime.of(11, 0), StatusReserva.CANCELADA);
        createReserva(quadra, cliente, gestor, data.plusDays(1), LocalTime.of(9, 0), StatusReserva.ATIVA);

        List<Reserva> encontradas = reservaRepository.findByDataAndSituacao(data, StatusReserva.ATIVA);

        assertThat(encontradas)
                .extracting(Reserva::getIdReserva)
                .containsExactlyInAnyOrder(primeira.getIdReserva(), segunda.getIdReserva());
    }

    @Test
    @DisplayName("Busca reservas por quadra, data e situação")
    void testFindByIdQuadraAndDataAndSituacao() {
        LocalDate data = LocalDate.of(2026, 6, 11);
        Quadra quadra = createQuadra("Quadra B");
        Quadra outraQuadra = createQuadra("Quadra C");
        Cliente cliente = createCliente("Bruno Costa");
        Gestor gestor = createGestor();
        Reserva primeira = createReserva(quadra, cliente, gestor, data, LocalTime.of(9, 0), StatusReserva.ATIVA);
        Reserva segunda = createReserva(quadra, cliente, gestor, data, LocalTime.of(10, 0), StatusReserva.ATIVA);
        createReserva(outraQuadra, cliente, gestor, data, LocalTime.of(11, 0), StatusReserva.ATIVA);
        createReserva(quadra, cliente, gestor, data, LocalTime.of(12, 0), StatusReserva.CANCELADA);
        createReserva(quadra, cliente, gestor, data.plusDays(1), LocalTime.of(9, 0), StatusReserva.ATIVA);

        List<Reserva> encontradas = reservaRepository
                .findByIdQuadraAndDataAndSituacao(quadra, data, StatusReserva.ATIVA);

        assertThat(encontradas)
                .extracting(Reserva::getIdReserva)
                .containsExactlyInAnyOrder(primeira.getIdReserva(), segunda.getIdReserva());
    }

    @Test
    @DisplayName("Lista reservas por situação ordenadas por data e horário")
    void testFindBySituacaoOrderByDataAscHoraInicioAsc() {
        Quadra quadra = createQuadra("Quadra D");
        Cliente cliente = createCliente("Camila Souza");
        Gestor gestor = createGestor();
        LocalDate primeiroDia = LocalDate.of(2026, 6, 12);
        LocalDate segundoDia = primeiroDia.plusDays(1);
        Reserva primeiraDoDia = createReserva(
                quadra, cliente, gestor, primeiroDia, LocalTime.of(10, 0), StatusReserva.ATIVA);
        Reserva primeiraDoHorario = createReserva(
                quadra, cliente, gestor, primeiroDia, LocalTime.of(9, 0), StatusReserva.ATIVA);
        Reserva segundoDiaReserva = createReserva(
                quadra, cliente, gestor, segundoDia, LocalTime.of(8, 0), StatusReserva.ATIVA);
        createReserva(quadra, cliente, gestor, primeiroDia, LocalTime.of(8, 0), StatusReserva.CANCELADA);

        List<Reserva> encontradas = reservaRepository
                .findBySituacaoOrderByDataAscHoraInicioAsc(StatusReserva.ATIVA);

        assertThat(encontradas)
                .extracting(Reserva::getIdReserva)
                .containsExactly(
                        primeiraDoHorario.getIdReserva(),
                        primeiraDoDia.getIdReserva(),
                        segundoDiaReserva.getIdReserva());
        assertThat(encontradas).allMatch(reserva -> reserva.getSituacao() == StatusReserva.ATIVA);
    }

    @Test
    @DisplayName("Busca reserva pelo ID com bloqueio pessimista")
    void testFindComBloqueioByIdReserva() {
        Reserva reserva = createReserva(
                createQuadra("Quadra E"),
                createCliente("Diego Alves"),
                createGestor(),
                LocalDate.of(2026, 6, 14),
                LocalTime.of(9, 0),
                StatusReserva.ATIVA);

        var encontrada = reservaRepository.findComBloqueioByIdReserva(reserva.getIdReserva());
        var inexistente = reservaRepository.findComBloqueioByIdReserva(-1L);

        assertThat(encontrada).isPresent();
        assertThat(encontrada.orElseThrow().getIdReserva()).isEqualTo(reserva.getIdReserva());
        assertThat(inexistente).isEmpty();
    }

    private Quadra createQuadra(String nome) {
        return quadraRepository.saveAndFlush(Quadra.builder()
                .nome(nome)
                .horaAbertura(LocalTime.of(8, 0))
                .horaFechamento(LocalTime.of(22, 0))
                .ativa(true)
                .build());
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

    private Reserva createReserva(
            Quadra quadra,
            Cliente cliente,
            Gestor gestor,
            LocalDate data,
            LocalTime horaInicio,
            StatusReserva situacao) {
        return reservaRepository.saveAndFlush(Reserva.builder()
                .idQuadra(quadra)
                .idCliente(cliente)
                .idGestor(gestor)
                .data(data)
                .horaInicio(horaInicio)
                .horaFim(horaInicio.plusHours(1))
                .situacao(situacao)
                .build());
    }
}
