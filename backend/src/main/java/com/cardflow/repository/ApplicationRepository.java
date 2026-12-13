
package com.cardflow.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.cardflow.entity.Application;
import com.cardflow.enums.ApplicationStatus;

@Repository
public interface ApplicationRepository
        extends JpaRepository<Application, Long> {

    // Check whether a national ID already has an approved application
    boolean existsByNationalIdAndStatus(
            String nationalId,
            ApplicationStatus status
    );

    // Get all applications belonging to a particular user
    List<Application> findAllByUser_Email(String email);
}
