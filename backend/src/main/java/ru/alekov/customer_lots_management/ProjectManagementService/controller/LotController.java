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
import ru.alekov.customer_lots_management.ProjectManagementService.dto.lot.CreateLotRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.lot.LotResponseDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.lot.UpdateLotRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.service.LotService;

import java.util.List;

@RestController
@RequestMapping("/api/lots")
@RequiredArgsConstructor
@Tag(name = "Lots", description = "API для управления лотами")
public class LotController {

    private final LotService lotService;

    @Operation(
            summary = "Создать новый лот",
            description = "Создает новый лот для заказчика"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Лот успешно создан"),
            @ApiResponse(responseCode = "400", description = "Неверные параметры запроса"),
            @ApiResponse(responseCode = "404", description = "Заказчик не найден")
    })
    @PostMapping
    public ResponseEntity<LotResponseDto> createLot(
            @Parameter(description = "Данные для создания лота", required = true)
            @RequestBody CreateLotRequestDto requestDto) {
        LotResponseDto createdLot = lotService.createLot(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdLot);
    }

    @Operation(summary = "Получить лот по ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Лот найден"),
            @ApiResponse(responseCode = "404", description = "Лот не найден")
    })
    @GetMapping("/{lotId}")
    public ResponseEntity<LotResponseDto> getLot(
            @Parameter(description = "ID лота", required = true, example = "1")
            @PathVariable Long lotId) {
        LotResponseDto lot = lotService.getLot(lotId);
        return ResponseEntity.ok(lot);
    }

    @Operation(
            summary = "Получить все лоты",
            description = "Возвращает список всех лотов с сортировкой по дате поставки"
    )
    @ApiResponse(responseCode = "200", description = "Список лотов получен")
    @GetMapping
    public ResponseEntity<List<LotResponseDto>> getAllLots() {
        List<LotResponseDto> lots = lotService.getAllLots();
        return ResponseEntity.ok(lots);
    }

    @Operation(summary = "Обновить данные лота")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Данные лота обновлены"),
            @ApiResponse(responseCode = "400", description = "Неверные параметры запроса"),
            @ApiResponse(responseCode = "404", description = "Лот или заказчик не найден")
    })
    @PutMapping("/{lotId}")
    public ResponseEntity<LotResponseDto> updateLot(
            @Parameter(description = "ID лота", required = true, example = "1")
            @PathVariable Long lotId,
            @Parameter(description = "Данные для обновления", required = true)
            @RequestBody UpdateLotRequestDto requestDto) {
        LotResponseDto updatedLot = lotService.updateLot(lotId, requestDto);
        return ResponseEntity.ok(updatedLot);
    }

    @Operation(summary = "Удалить лот")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Лот удален"),
            @ApiResponse(responseCode = "404", description = "Лот не найден")
    })
    @DeleteMapping("/{lotId}")
    public ResponseEntity<Void> deleteLot(
            @Parameter(description = "ID лота", required = true, example = "1")
            @PathVariable Long lotId) {
        lotService.deleteLot(lotId);
        return ResponseEntity.noContent().build();
    }

    @Operation(
            summary = "Получить лоты заказчика",
            description = "Возвращает все лоты конкретного заказчика"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Лоты найдены"),
            @ApiResponse(responseCode = "404", description = "Заказчик не найден")
    })
    @GetMapping("/customer/{customerCode}")
    public ResponseEntity<List<LotResponseDto>> getLotsByCustomer(
            @Parameter(
                    description = "Код заказчика",
                    required = true,
                    example = "d39d299d-270d-4fd3-94c6-46aed4900750"
            )
            @PathVariable String customerCode) {
        List<LotResponseDto> lots = lotService.getLotsByCustomer(customerCode);
        return ResponseEntity.ok(lots);
    }
}