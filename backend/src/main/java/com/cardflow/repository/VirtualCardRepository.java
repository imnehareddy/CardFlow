
package com.cardflow.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.cardflow.entity.VirtualCard;

@Repository
public interface VirtualCardRepository
        extends JpaRepository<VirtualCard, Long> {

    // Check whether a card number already exists
    boolean existsByCardNumber(String cardNumber);

    // Get all cards belonging to a particular user
    List<VirtualCard> findAllByApplication_User_Email(String email);

    // Find a particular card only if it belongs to the user
    Optional<VirtualCard> findByIdAndApplication_User_Email(
            Long cardId,
            String email
    );
}
