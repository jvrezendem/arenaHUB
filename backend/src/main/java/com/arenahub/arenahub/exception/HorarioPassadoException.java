package com.arenahub.arenahub.exception;

public class HorarioPassadoException extends RuntimeException {
    public HorarioPassadoException() {
        super("Não é possível reservar um horário que já passou.");
    }
}
