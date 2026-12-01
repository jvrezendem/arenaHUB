package com.arenahub.arenahub.exception;

public class DataPassadaException extends RuntimeException {
    public DataPassadaException() {
        super("Não é possível consultar datas anteriores a hoje.");
    }
}
