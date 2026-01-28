package ru.alekov.customer_lots_management.ProjectManagementService.service;

import ru.alekov.customer_lots_management.ProjectManagementService.dto.customer.CreateCustomerRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.customer.CustomerResponseDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.customer.UpdateCustomerRequestDto;

import java.util.List;

public interface CustomerService {

    CustomerResponseDto createCustomer(CreateCustomerRequestDto requestDto);

    CustomerResponseDto getCustomer(String customerCode);

    List<CustomerResponseDto> getAllCustomers();

    CustomerResponseDto updateCustomer(String customerCode, UpdateCustomerRequestDto requestDto);

    void deleteCustomer(String customerCode);

}
