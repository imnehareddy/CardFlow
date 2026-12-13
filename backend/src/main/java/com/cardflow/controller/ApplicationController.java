
package com.cardflow.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cardflow.dto.ApplicationRequest;
import com.cardflow.dto.ApplicationResponse;
import com.cardflow.dto.ApplicationSummaryResponse;
import com.cardflow.service.ApplicationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    // Submit application for logged-in user
    @PostMapping
    public ResponseEntity<ApplicationResponse> submitApplication(
            @Valid @RequestBody ApplicationRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        ApplicationResponse response =
                applicationService.submitApplication(request, email);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get all applications (existing endpoint)
    @GetMapping
    public ResponseEntity<List<ApplicationSummaryResponse>> getAllApplications() {

        List<ApplicationSummaryResponse> applications =
                applicationService.getAllApplications();

        return ResponseEntity.ok(applications);
    }

    // Get applications belonging to logged-in user
    @GetMapping("/my")
    public ResponseEntity<List<ApplicationSummaryResponse>> getMyApplications(
            Authentication authentication) {

        String email = authentication.getName();

        List<ApplicationSummaryResponse> applications =
                applicationService.getMyApplications(email);

        return ResponseEntity.ok(applications);
    }
}
