
package com.cardflow.service;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import com.cardflow.dto.ApplicationRequest;
import com.cardflow.dto.ApplicationResponse;
import com.cardflow.entity.Application;
import com.cardflow.entity.User;
import com.cardflow.entity.VirtualCard;
import com.cardflow.enums.ApplicationStatus;
import com.cardflow.enums.CardTier;
import com.cardflow.repository.ApplicationRepository;
import com.cardflow.repository.UserRepository;
import com.cardflow.repository.VirtualCardRepository;

@ExtendWith(MockitoExtension.class)
class ApplicationServiceTest {

    private static final String TEST_EMAIL = "test@example.com";

    @Mock
    private ApplicationRepository applicationRepository;

    @Mock
    private VirtualCardRepository virtualCardRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private ApplicationService applicationService;

    private ApplicationRequest request;
    private User user;

    @BeforeEach
    void setUp() {

        request = new ApplicationRequest();

        request.setApplicantName("Test User");
        request.setEmail(TEST_EMAIL);
        request.setNationalId("NID12345");
        request.setAnnualIncome(new BigDecimal("90000"));
        request.setCreditScore(750);

        user = new User();
        user.setFullName("Test User");
        user.setEmail(TEST_EMAIL);

        when(userRepository.findByEmail(TEST_EMAIL))
                .thenReturn(Optional.of(user));
    }

    @Test
    void testApplicationApproval() {

        when(applicationRepository.existsByNationalIdAndStatus(
                any(), any())).thenReturn(false);

        when(applicationRepository.save(any(Application.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        when(virtualCardRepository.save(any(VirtualCard.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        ApplicationResponse response =
                applicationService.submitApplication(request, TEST_EMAIL);

        assertEquals(ApplicationStatus.APPROVED, response.getStatus());
        assertEquals("Application Approved", response.getMessage());

        verify(applicationRepository).save(any(Application.class));
        verify(virtualCardRepository).save(any(VirtualCard.class));
    }

    @Test
    void testApplicationRejectionForLowCreditScore() {

        request.setCreditScore(550);

        when(applicationRepository.existsByNationalIdAndStatus(
                any(), any())).thenReturn(false);

        when(applicationRepository.save(any(Application.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        ApplicationResponse response =
                applicationService.submitApplication(request, TEST_EMAIL);

        assertEquals(ApplicationStatus.REJECTED, response.getStatus());

        assertEquals(
                "Credit score must be at least 600",
                response.getRejectionReason()
        );

        verify(virtualCardRepository, never()).save(any());
    }

    @Test
    void testStandardCardAllocation() {

        request.setAnnualIncome(new BigDecimal("50000"));

        when(applicationRepository.existsByNationalIdAndStatus(
                any(), any())).thenReturn(false);

        when(applicationRepository.save(any(Application.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        when(virtualCardRepository.save(any(VirtualCard.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        ApplicationResponse response =
                applicationService.submitApplication(request, TEST_EMAIL);

        assertEquals(ApplicationStatus.APPROVED, response.getStatus());
        assertEquals(CardTier.STANDARD, response.getCardTier());
        assertEquals(new BigDecimal("3000"), response.getCreditLimit());
    }

    @Test
    void testPremiumCardAllocation() {

        request.setAnnualIncome(new BigDecimal("80000"));

        when(applicationRepository.existsByNationalIdAndStatus(
                any(), any())).thenReturn(false);

        when(applicationRepository.save(any(Application.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        when(virtualCardRepository.save(any(VirtualCard.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        ApplicationResponse response =
                applicationService.submitApplication(request, TEST_EMAIL);

        assertEquals(CardTier.PREMIUM, response.getCardTier());
        assertEquals(new BigDecimal("10000"), response.getCreditLimit());
    }

    @Test
    void testDuplicateApprovedApplication() {

        when(applicationRepository.existsByNationalIdAndStatus(
                any(), any())).thenReturn(true);

        assertThrows(
                ResponseStatusException.class,
                () -> applicationService.submitApplication(request, TEST_EMAIL)
        );

        verify(applicationRepository, never()).save(any());
        verify(virtualCardRepository, never()).save(any());
    }
}
