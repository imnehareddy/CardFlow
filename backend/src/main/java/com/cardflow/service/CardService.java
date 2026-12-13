
package com.cardflow.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.cardflow.dto.PinRequest;
import com.cardflow.entity.VirtualCard;
import com.cardflow.repository.VirtualCardRepository;

@Service
public class CardService {

    private final VirtualCardRepository virtualCardRepository;
    private final PasswordEncoder passwordEncoder;

    public CardService(
            VirtualCardRepository virtualCardRepository,
            PasswordEncoder passwordEncoder) {

        this.virtualCardRepository = virtualCardRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Activate card belonging to logged-in user
    @Transactional
    public String activateCard(
            Long cardId,
            PinRequest request,
            String email) {

        // Find card only if it belongs to this user
        VirtualCard card = virtualCardRepository
                .findByIdAndApplication_User_Email(cardId, email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Card not found"
                ));

        // Check whether card is already activated
        if (card.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Card is already activated"
            );
        }

        // Hash PIN using BCrypt
        String hashedPin = passwordEncoder.encode(request.getPin());

        card.setPinHash(hashedPin);
        card.setActive(true);

        virtualCardRepository.save(card);

        return "Card activated successfully!";
    }
}
