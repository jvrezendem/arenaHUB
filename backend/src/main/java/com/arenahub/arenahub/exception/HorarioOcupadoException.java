package com.arenahub.arenahub.exception;

public class HorarioOcupadoException extends RuntimeException {
    public HorarioOcupadoException() {
        super("Este horário já tem uma reserva. Escolha um horário marcado como Livre.");
    }
}
