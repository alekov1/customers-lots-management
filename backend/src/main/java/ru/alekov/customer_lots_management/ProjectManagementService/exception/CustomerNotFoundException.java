package ru.alekov.customer_lots_management.ProjectManagementService.exception;

public class CustomerNotFoundException extends RuntimeException {
    public CustomerNotFoundException(String message) {
        super(message);
    }
}
