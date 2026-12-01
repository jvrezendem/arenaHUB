package com.arenahub.arenahub.exception;

public class HorarioForaDoFuncionamentoException extends RuntimeException {
    public HorarioForaDoFuncionamentoException() {
        super("O horário escolhido está fora do funcionamento da quadra.");
    }
}
