package com.arenahub.arenahub.exception;

public class SaldoMaximoAtingidoException extends RuntimeException {
    public SaldoMaximoAtingidoException(String nomeAluno, int saldoMaximo) {
        super(nomeAluno + " já tem " + saldoMaximo + " de " + saldoMaximo + " créditos.");
    }
}
