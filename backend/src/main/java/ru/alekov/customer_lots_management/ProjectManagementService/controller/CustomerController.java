package ru.alekov.customer_lots_management.ProjectManagementService.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.customer.CreateCustomerRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.customer.CustomerResponseDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.customer.UpdateCustomerRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.service.CustomerService;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
@Tag(name = "Customers", description = "API для управления заказчиками")
public class CustomerController {

    private final CustomerService customerService;


    @Operation(
            summary = "Создать нового заказчика",
            description = "Создает нового заказчика в системе"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Заказчик успешно создан"),
            @ApiResponse(responseCode = "400", description = "Неверные параметры запроса"),
            @ApiResponse(responseCode = "404", description = "Основной заказчик не найден (если указан customerCodeMain)")
    })
    @PostMapping
    public ResponseEntity<CustomerResponseDto> createCustomer(
            @Parameter(description = "Данные для создания заказчика", required = true,
                    example = "{\n" +
                            "  \"customerName\": \"ООО Ромашка\",\n" +
                            "  \"customerInn\": \"1234567890\",\n" +
                            "  \"customerKpp\": \"123456789\",\n" +
                            "  \"customerLegalAddress\": \"г. Москва, ул. Пушкина, д. 1\",\n" +
                            "  \"customerPostalAddress\": \"г. Москва, ул. Пушкина, д. 1\",\n" +
                            "  \"customerEmail\": \"romashka@example.com\",\n" +
                            "  \"customerCodeMain\": null,\n" +
                            "  \"isOrganization\": true,\n" +
                            "  \"isPerson\": false\n" +
                            "}")
            @RequestBody CreateCustomerRequestDto requestDto) {
        CustomerResponseDto response = customerService.createCustomer(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }


    @Operation(summary = "Получить заказчика по коду")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Заказчик найден"),
            @ApiResponse(responseCode = "404", description = "Заказчик не найден")
    })
    @GetMapping("/{customerCode}")
    public ResponseEntity<CustomerResponseDto> getCustomer(
            @Parameter(description = "Уникальный код заказчика",
                    required = true, example = "d39d299d-270d-4fd3-94c6-46aed4900750")
            @PathVariable String customerCode) {
        CustomerResponseDto response = customerService.getCustomer(customerCode);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "Получить всех заказчиков")
    @ApiResponse(responseCode = "200", description = "Список заказчиков получен")
    @GetMapping
    public ResponseEntity<List<CustomerResponseDto>> getAllCustomers() {
        List<CustomerResponseDto> customers = customerService.getAllCustomers();
        return ResponseEntity.ok(customers);
    }

    @Operation(summary = "Обновить данные заказчика")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Данные заказчика обновлены"),
            @ApiResponse(responseCode = "404", description = "Заказчик не найден")
    })
    @PutMapping("/{customerCode}")
    public ResponseEntity<CustomerResponseDto> updateCustomer(
            @Parameter(description = "Уникальный код заказчика", required = true, example = "d39d299d-270d-4fd3-94c6-46aed4900750")
            @PathVariable String customerCode,
            @Parameter(description = "Данные для обновления", required = true)
            @RequestBody UpdateCustomerRequestDto requestDto) {
        CustomerResponseDto response = customerService.updateCustomer(customerCode, requestDto);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "Удалить заказчика")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Заказчик удален"),
            @ApiResponse(responseCode = "404", description = "Заказчик не найден"),
            @ApiResponse(responseCode = "409", description = "Невозможно удалить (используется другими лотами)")
    })
    @DeleteMapping("/{customerCode}")
    public ResponseEntity<Void> deleteCustomer(
            @Parameter(description = "Уникальный код заказчика",
                    required = true, example = "d39d299d-270d-4fd3-94c6-46aed4900750")
            @PathVariable String customerCode) {
        customerService.deleteCustomer(customerCode);
        return ResponseEntity.noContent().build();
    }
}