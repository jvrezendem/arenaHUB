package com.arenahub.arenahub.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.database.models.Quadra;
import com.arenahub.arenahub.database.models.Reserva;
import com.arenahub.arenahub.database.models.enums.StatusReserva;
import com.arenahub.arenahub.database.models.enums.UserRoles;
import com.arenahub.arenahub.database.repository.IClienteRepository;
import com.arenahub.arenahub.database.repository.IGestorRepository;
import com.arenahub.arenahub.database.repository.IQuadraRepository;
import com.arenahub.arenahub.database.repository.IReservaRepository;
import com.arenahub.arenahub.dto.request.ReservaRequestDto;
import com.arenahub.arenahub.dto.request.ReservaUpdateRequestDto;
import com.arenahub.arenahub.dto.response.ReservaResponseDto;
import com.arenahub.arenahub.exception.HorarioOcupadoException;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@ActiveProfiles("test")
class ReservaServiceTest {

    private static final LocalTime ABERTURA = LocalTime.of(8, 0);
    private static final LocalTime FECHAMENTO = LocalTime.of(22, 0);

    @Autowired
    ReservaService reservaService;

    @Autowired
    IReservaRepository reservaRepository;

    @Autowired
    IQuadraRepository quadraRepository;

    @Autowired
    IClienteRepository clienteRepository;

    @Autowired
    IGestorRepository gestorRepository;

    private Quadra quadra;
    private Gestor gestor;

    @BeforeEach
    void setUp() {
        // Sem transação de teste: os cenários concorrentes precisam de transações independentes.
        reservaRepository.deleteAll();
        clienteRepository.deleteAll();
        gestorRepository.deleteAll();
        quadraRepository.deleteAll();

        quadra = quadraRepository.saveAndFlush(Quadra.builder()
                .nome("Quadra de integração")
                .horaAbertura(ABERTURA)
                .horaFechamento(FECHAMENTO)
                .ativa(true)
                .build());

        gestor = gestorRepository.saveAndFlush(Gestor.builder()
                .nome("Gestor de integração")
                .email("gestor-integracao@example.com")
                .senhaHash("hash")
                .role(UserRoles.GESTOR)
                .build());
    }

    @Test
    @DisplayName("Permite somente uma reserva quando duas confirmações concorrem pelo mesmo horário")
    void testCreateReservaConcorrenteNoMesmoHorario() throws Exception {
        LocalDate data = LocalDate.now().plusDays(2);
        LocalTime hora = LocalTime.of(10, 0);
        CountDownLatch prontas = new CountDownLatch(2);
        CountDownLatch iniciar = new CountDownLatch(1);
        ExecutorService executor = Executors.newFixedThreadPool(2);

        try {
            Future<ResultadoTentativa> primeira = executor.submit(() -> tentarReservar(
                    new ReservaRequestDto(quadra.getIdQuadra(), data, hora, "Cliente concorrente A"),
                    prontas,
                    iniciar));
            Future<ResultadoTentativa> segunda = executor.submit(() -> tentarReservar(
                    new ReservaRequestDto(quadra.getIdQuadra(), data, hora, "Cliente concorrente B"),
                    prontas,
                    iniciar));

            assertThat(prontas.await(5, TimeUnit.SECONDS)).isTrue();
            iniciar.countDown();

            ResultadoTentativa resultadoA = primeira.get(15, TimeUnit.SECONDS);
            ResultadoTentativa resultadoB = segunda.get(15, TimeUnit.SECONDS);

            assertThat(List.of(resultadoA, resultadoB))
                    .filteredOn(resultado -> resultado.resposta() != null)
                    .hasSize(1);
            assertThat(List.of(resultadoA, resultadoB))
                    .filteredOn(resultado -> resultado.erro() instanceof HorarioOcupadoException)
                    .hasSize(1);

            List<Reserva> ativas = reservaRepository.findByIdQuadraAndDataAndSituacao(
                    quadra, data, StatusReserva.ATIVA);
            assertThat(ativas)
                    .filteredOn(reserva -> reserva.getHoraInicio().equals(hora))
                    .hasSize(1);
        } finally {
            iniciar.countDown();
            executor.shutdownNow();
        }
    }

    @Test
    @DisplayName("Mantém a reserva no horário original se a alteração para horário ocupado falhar")
    void testUpdateReservaOcupadaMantemHorarioOriginal() {
        LocalDate data = LocalDate.now().plusDays(3);
        ReservaResponseDto original = criarReserva(data, LocalTime.of(9, 0), "Cliente original");
        ReservaResponseDto ocupante = criarReserva(data, LocalTime.of(11, 0), "Cliente destino");

        assertThatThrownBy(() -> reservaService.updateReserva(
                new ReservaUpdateRequestDto(quadra.getIdQuadra(), data, LocalTime.of(11, 0)),
                original.idReserva()))
                .isInstanceOf(HorarioOcupadoException.class);

        Reserva originalPersistida = reservaRepository.findById(original.idReserva()).orElseThrow();
        Reserva destinoPersistido = reservaRepository.findById(ocupante.idReserva()).orElseThrow();
        assertThat(originalPersistida.getHoraInicio()).isEqualTo(LocalTime.of(9, 0));
        assertThat(originalPersistida.getSituacao()).isEqualTo(StatusReserva.ATIVA);
        assertThat(destinoPersistido.getHoraInicio()).isEqualTo(LocalTime.of(11, 0));
        assertThat(destinoPersistido.getSituacao()).isEqualTo(StatusReserva.ATIVA);
    }

    @Test
    @DisplayName("Libera o horário anterior após alterar a reserva para um horário livre")
    void testUpdateReservaLiberaHorarioAnterior() {
        LocalDate data = LocalDate.now().plusDays(4);
        ReservaResponseDto original = criarReserva(data, LocalTime.of(9, 0), "Cliente em alteração");

        ReservaResponseDto atualizada = reservaService.updateReserva(
                new ReservaUpdateRequestDto(quadra.getIdQuadra(), data, LocalTime.of(11, 0)),
                original.idReserva());

        List<Reserva> ativas = reservaRepository.findByIdQuadraAndDataAndSituacao(
                quadra, data, StatusReserva.ATIVA);
        assertThat(atualizada.idReserva()).isEqualTo(original.idReserva());
        assertThat(ativas).hasSize(1);
        assertThat(ativas.get(0).getIdReserva()).isEqualTo(original.idReserva());
        assertThat(ativas.get(0).getHoraInicio()).isEqualTo(LocalTime.of(11, 0));
        assertThat(ativas).noneMatch(reserva -> reserva.getHoraInicio().equals(LocalTime.of(9, 0)));
    }

    @Test
    @DisplayName("Preserva a reserva cancelada e permite criar outra no mesmo horário")
    void testCancelReservaPermiteReutilizarHorarioSemReativarHistorico() {
        LocalDate data = LocalDate.now().plusDays(5);
        ReservaResponseDto cancelada = criarReserva(data, LocalTime.of(10, 0), "Cliente anterior");

        reservaService.cancelReserva(cancelada.idReserva());
        ReservaResponseDto nova = criarReserva(data, LocalTime.of(10, 0), "Novo cliente");

        Reserva registroCancelado = reservaRepository.findById(cancelada.idReserva()).orElseThrow();
        List<Reserva> ativas = reservaRepository.findByIdQuadraAndDataAndSituacao(
                quadra, data, StatusReserva.ATIVA);

        assertThat(registroCancelado.getSituacao()).isEqualTo(StatusReserva.CANCELADA);
        assertThat(nova.idReserva()).isNotEqualTo(cancelada.idReserva());
        assertThat(ativas)
                .filteredOn(reserva -> reserva.getHoraInicio().equals(LocalTime.of(10, 0)))
                .extracting(Reserva::getIdReserva)
                .containsExactly(nova.idReserva());
        assertThat(reservaService.getAllReserva(true))
                .extracting(ReservaResponseDto::idReserva)
                .contains(cancelada.idReserva());
    }

    private ResultadoTentativa tentarReservar(
            ReservaRequestDto request,
            CountDownLatch prontas,
            CountDownLatch iniciar) throws InterruptedException {
        prontas.countDown();
        if (!iniciar.await(5, TimeUnit.SECONDS)) {
            throw new IllegalStateException("O teste não liberou o início das tentativas concorrentes.");
        }

        try {
            return new ResultadoTentativa(reservaService.createReserva(request, gestor), null);
        } catch (RuntimeException erro) {
            return new ResultadoTentativa(null, erro);
        }
    }

    private ReservaResponseDto criarReserva(LocalDate data, LocalTime hora, String nomeCliente) {
        return reservaService.createReserva(
                new ReservaRequestDto(quadra.getIdQuadra(), data, hora, nomeCliente), gestor);
    }

    private record ResultadoTentativa(ReservaResponseDto resposta, RuntimeException erro) {
    }
}
