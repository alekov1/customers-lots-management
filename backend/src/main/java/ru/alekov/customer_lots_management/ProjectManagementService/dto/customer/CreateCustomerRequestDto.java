package ru.alekov.customer_lots_management.ProjectManagementService.dto.customer;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Запрос на создание заказчика")
public record CreateCustomerRequestDto(

        @Schema(description = "Наименование заказчика", example = "ООО Ромашка", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank(message = "Наименование заказчика не может быть пустым")
        String customerName,

        @Schema(description = "ИНН заказчика", example = "1234567890", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank(message = "ИНН не может быть пустым")
        String customerInn,

        @Schema(description = "КПП заказчика", example = "123456789")
        String customerKpp,

        @Schema(description = "Юридический адрес", example = "г. Москва, ул. Пушкина, д. 1", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank(message = "Юридический адрес не может быть пустым")
        String customerLegalAddress,

        @Schema(description = "Почтовый адрес", example = "г. Москва, ул. Пушкина, д. 1")
        String customerPostalAddress,

        @Schema(description = "Email заказчика", example = "romashka@example.com")
        @Email(message = "Некорректный формат email")
        String customerEmail,

        @Schema(description = "Код основного заказчика (для филиалов)", example = "d39d299d-270d-4fd3-94c6-46aed4900750")
        String customerCodeMain,

        @Schema(description = "Является организацией", example = "true")
        @NotNull(message = "Поле обязательно")
        Boolean isOrganization,

        @Schema(description = "Является физическим лицом", example = "false")
        @NotNull(message = "Поле обязательно")
        Boolean isPerson
) {}