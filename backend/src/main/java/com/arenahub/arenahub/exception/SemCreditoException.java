package com.arenahub.arenahub.exception;

public class SemCreditoException extends RuntimeException {
    public SemCreditoException(String nomeAluno) {
        super(nomeAluno + " não tem créditos para dar baixa.");
    }
}
