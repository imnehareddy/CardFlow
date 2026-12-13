
package com.cardflow.service;

import java.math.BigDecimal;
import java.security.SecureRandom;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.cardflow.dto.ApplicationRequest;
import com.cardflow.dto.ApplicationResponse;
import com.cardflow.dto.ApplicationSummaryResponse;
import com.cardflow.dto.CardSummaryResponse;
import com.cardflow.entity.Application;
import com.cardflow.entity.User;
import com.cardflow.entity.VirtualCard;
import com.cardflow.enums.ApplicationStatus;
import com.cardflow.enums.CardTier;
import com.cardflow.repository.ApplicationRepository;
import com.cardflow.repository.UserRepository;
import com.cardflow.repository.VirtualCardRepository;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final VirtualCardRepository virtualCardRepository;
    private final UserRepository userRepository;

    private final SecureRandom random = new SecureRandom();

    public ApplicationService(
            ApplicationRepository applicationRepository,
            VirtualCardRepository virtualCardRepository,
            UserRepository userRepository) {

        this.applicationRepository = applicationRepository;
        this.virtualCardRepository = virtualCardRepository;
        this.userRepository = userRepository;
    }

    // Submit application for logged-in user
    @Transactional
    public ApplicationResponse submitApplication(
            ApplicationRequest request, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        // Check duplicate approved application
        if (applicationRepository.existsByNationalIdAndStatus(
                request.getNationalId(), ApplicationStatus.APPROVED)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "An approved application already exists for this National ID");
        }

        // Create application
        Application application = new Application();

        application.setApplicantName(request.getApplicantName());
        application.setEmail(request.getEmail());
        application.setNationalId(request.getNationalId());
        application.setAnnualIncome(request.getAnnualIncome());
        application.setCreditScore(request.getCreditScore());
        application.setUser(user);

        // Check eligibility
        String rejectionReason = null;

        if (request.getCreditScore() < 600) {
            rejectionReason = "Credit score must be at least 600";
        } else if (request.getAnnualIncome()
                .compareTo(new BigDecimal("20000")) < 0) {
            rejectionReason = "Annual income must be at least 20000";
        }

        // Reject application
        if (rejectionReason != null) {

            application.setStatus(ApplicationStatus.REJECTED);
            application.setRejectionReason(rejectionReason);

            application = applicationRepository.save(application);

            ApplicationResponse response = new ApplicationResponse();

            response.setApplicationId(application.getId());
            response.setStatus(ApplicationStatus.REJECTED);
            response.setMessage("Application Rejected");
            response.setRejectionReason(rejectionReason);

            return response;
        }

        // Approve application
        application.setStatus(ApplicationStatus.APPROVED);
        application = applicationRepository.save(application);

        // Create virtual card
        VirtualCard card = new VirtualCard();

        card.setApplication(application);
        card.setCardNumber(generateCardNumber());
        card.setCvv(generateCvv());
        card.setActive(false);

        // Allocate card tier and credit limit
        if (request.getAnnualIncome()
                .compareTo(new BigDecimal("80000")) >= 0) {

            card.setCardTier(CardTier.PREMIUM);
            card.setCreditLimit(new BigDecimal("10000"));

        } else {

            card.setCardTier(CardTier.STANDARD);
            card.setCreditLimit(new BigDecimal("3000"));
        }

        card = virtualCardRepository.save(card);

        // Prepare response
        ApplicationResponse response = new ApplicationResponse();

        response.setApplicationId(application.getId());
        response.setStatus(ApplicationStatus.APPROVED);
        response.setMessage("Application Approved");

        response.setCardId(card.getId());
        response.setCardNumber(card.getCardNumber());
        response.setCvv(card.getCvv());
        response.setCardTier(card.getCardTier());
        response.setCreditLimit(card.getCreditLimit());

        return response;
    }

    // Get all applications
    @Transactional(readOnly = true)
    public List<ApplicationSummaryResponse> getAllApplications() {

        return applicationRepository.findAll()
                .stream()
                .map(this::convertToApplicationSummary)
                .collect(Collectors.toList());
    }

    // Get logged-in user's applications
    @Transactional(readOnly = true)
    public List<ApplicationSummaryResponse> getMyApplications(String email) {

        return applicationRepository.findAllByUser_Email(email)
                .stream()
                .map(this::convertToApplicationSummary)
                .collect(Collectors.toList());
    }

    private ApplicationSummaryResponse convertToApplicationSummary(
            Application application) {

        ApplicationSummaryResponse response =
                new ApplicationSummaryResponse();

        response.setApplicationId(application.getId());
        response.setApplicantName(application.getApplicantName());
        response.setEmail(application.getEmail());
        response.setAnnualIncome(application.getAnnualIncome());
        response.setCreditScore(application.getCreditScore());
        response.setStatus(application.getStatus());
        response.setRejectionReason(application.getRejectionReason());
        response.setCreatedAt(application.getCreatedAt());

        return response;
    }

    // Get all virtual cards
    @Transactional(readOnly = true)
    public List<CardSummaryResponse> getAllCards() {

        return virtualCardRepository.findAll()
                .stream()
                .map(this::convertToCardSummary)
                .collect(Collectors.toList());
    }

    // Get logged-in user's cards
    @Transactional(readOnly = true)
    public List<CardSummaryResponse> getMyCards(String email) {

        return virtualCardRepository
                .findAllByApplication_User_Email(email)
                .stream()
                .map(this::convertToCardSummary)
                .collect(Collectors.toList());
    }

    // Get virtual card by ID
    @Transactional(readOnly = true)
    public CardSummaryResponse getCardById(Long cardId) {

        VirtualCard card = virtualCardRepository.findById(cardId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Card not found with ID: " + cardId));

        return convertToCardSummary(card);
    }

    // Get card belonging to logged-in user
    @Transactional(readOnly = true)
    public CardSummaryResponse getMyCardById(
            Long cardId, String email) {

        VirtualCard card = virtualCardRepository
                .findByIdAndApplication_User_Email(cardId, email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Card not found"));

        return convertToCardSummary(card);
    }

    // Convert card into safe response DTO
    private CardSummaryResponse convertToCardSummary(VirtualCard card) {

        CardSummaryResponse response = new CardSummaryResponse();

        response.setCardId(card.getId());

        String cardNumber = card.getCardNumber();

        response.setMaskedCardNumber(
                "XXXX XXXX XXXX " +
                cardNumber.substring(cardNumber.length() - 4));

        response.setCardTier(card.getCardTier());
        response.setCreditLimit(card.getCreditLimit());
        response.setActive(card.isActive());

        response.setApplicationId(card.getApplication().getId());
        response.setApplicantName(
                card.getApplication().getApplicantName());

        return response;
    }

    // Generate unique random 16-digit card number
    private String generateCardNumber() {

        String cardNumber;

        do {
            StringBuilder number = new StringBuilder();

            // First digit must be 1-9
            number.append(random.nextInt(9) + 1);

            // Generate remaining 15 digits
            for (int i = 0; i < 15; i++) {
                number.append(random.nextInt(10));
            }

            cardNumber = number.toString();

        } while (virtualCardRepository.existsByCardNumber(cardNumber));

        return cardNumber;
    }

    // Generate random 3-digit CVV (000-999)
    private String generateCvv() {

        return String.format("%03d", random.nextInt(1000));
    }
}
