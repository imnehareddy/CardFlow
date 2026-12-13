
package com.cardflow.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.cardflow.dto.CardSummaryResponse;
import com.cardflow.dto.PinRequest;
import com.cardflow.service.ApplicationService;
import com.cardflow.service.CardService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/cards")
public class CardController {

    private final CardService cardService;
    private final ApplicationService applicationService;

    public CardController(
            CardService cardService,
            ApplicationService applicationService) {

        this.cardService = cardService;
        this.applicationService = applicationService;
    }

    // Activate card belonging to logged-in user
    @PostMapping("/{cardId}/activate")
    public ResponseEntity<String> activateCard(
            @PathVariable Long cardId,
            @Valid @RequestBody PinRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        cardService.activateCard(cardId, request, email);

        return ResponseEntity.ok("Card activated successfully!");
    }

    // Get cards belonging to logged-in user
    @GetMapping("/my")
    public ResponseEntity<List<CardSummaryResponse>> getMyCards(
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                applicationService.getMyCards(email)
        );
    }

    // Get a particular card belonging to logged-in user
    @GetMapping("/{cardId}")
    public ResponseEntity<CardSummaryResponse> getCardById(
            @PathVariable Long cardId,
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                applicationService.getMyCardById(cardId, email)
        );
    }
}
