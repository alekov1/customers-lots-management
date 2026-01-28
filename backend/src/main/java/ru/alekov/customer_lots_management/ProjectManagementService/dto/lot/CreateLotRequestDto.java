package ru.alekov.customer_lots_management.ProjectManagementService.dto.lot;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Schema(description = "Запрос на создание лота")
public record CreateLotRequestDto(

        @Schema(description = "Наименование лота", example = "Поставка компьютеров", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank(message = "Наименование лота не может быть пустым")
        String lotName,

        @Schema(
                description = "Код заказчика",
                example = "d39d299d-270d-4fd3-94c6-46aed4900750",
                requiredMode = Schema.RequiredMode.REQUIRED
        )
        @NotBlank(message = "Код заказчика не может быть пустым")
        String customerCode,

        @Schema(description = "Цена", example = "1500000.50", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotNull(message = "Цена не может быть пустой")
        @PositiveOrZero(message = "Цена не может быть отрицательной")
        BigDecimal price,

        @Schema(
                description = "Код валюты",
                example = "RUB",
                allowableValues = {"RUB", "USD", "EUR"},
                requiredMode = Schema.RequiredMode.REQUIRED
        )
        @NotBlank(message = "Код валюты не может быть пустым")
        String currencyCode,

        @Schema(
                description = "Ставка НДС",
                example = "20%",
                allowableValues = {"Без НДС", "18%", "20%"},
                requiredMode = Schema.RequiredMode.REQUIRED
        )
        @NotBlank(message = "Ставка НДС не может быть пустой")
        String ndsRate,

        @Schema(description = "Место поставки", example = "г. Москва, склад №5")
        String placeDelivery,

        @Schema(description = "Дата поставки", example = "2024-12-31T15:30:00")
        LocalDateTime dateDelivery
) {}