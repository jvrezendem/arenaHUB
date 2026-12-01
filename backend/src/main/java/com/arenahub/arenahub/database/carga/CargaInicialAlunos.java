package com.arenahub.arenahub.database.carga;

import java.util.List;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.enums.TipoCliente;
import com.arenahub.arenahub.database.repository.IClienteRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * Carga inicial de clientes do tipo ALUNO (RF-012 a RF-014).
 * Roda na subida da aplicação e não duplica alunos já cadastrados.
 * Alunos não são cadastrados pela interface; o cliente AVULSO é criado
 * automaticamente na reserva e não faz parte desta carga.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CargaInicialAlunos implements ApplicationRunner {

    private static final short SALDO_INICIAL = 0;

    // Alunos dos "Dados fixos do protótipo" (Protótipo de Interfaces, seção 1.1)
    private static final List<String> ALUNOS = List.of(
            "Ana Souza",
            "Bruno Lima",
            "Carla Mendes",
            "Diego Rocha");

    private final IClienteRepository clienteRepository;

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        int criados = 0;
        for (String nome : ALUNOS) {
            if (clienteRepository.existsByNomeAndTipo(nome, TipoCliente.ALUNO)) {
                continue;
            }
            clienteRepository.save(Cliente.builder()
                    .nome(nome)
                    .tipo(TipoCliente.ALUNO)
                    .saldoCreditos(SALDO_INICIAL)
                    .build());
            criados++;
        }
        log.info("Carga inicial de alunos: {} criados, {} já existiam.", criados, ALUNOS.size() - criados);
    }
}
