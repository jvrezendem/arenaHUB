package com.arenahub.arenahub.database.repository;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.database.models.enums.UserRoles;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
public class IGestorRepositoryTest {

    @Autowired
    IGestorRepository gestorRepository;

    @Test
    @DisplayName("Busca gestor pelo e-mail")
    void testFindByEmail() {
        createGestor("Ana Silva", "ana@example.com");

        Gestor encontrado = gestorRepository.findByEmail("ana@example.com");
        Gestor inexistente = gestorRepository.findByEmail("outro@example.com");

        assertThat(encontrado).isNotNull();
        assertThat(encontrado.getNome()).isEqualTo("Ana Silva");
        assertThat(inexistente).isNull();
    }

    private Gestor createGestor(String nome, String email) {
        return gestorRepository.saveAndFlush(Gestor.builder()
                .nome(nome)
                .email(email)
                .senhaHash("hash")
                .role(UserRoles.GESTOR)
                .build());
    }
}
