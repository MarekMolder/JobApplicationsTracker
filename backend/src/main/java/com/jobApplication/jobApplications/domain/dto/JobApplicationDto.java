package com.jobApplication.jobApplications.domain.dto;

import com.jobApplication.jobApplications.domain.entities.ApplicationPriority;
import com.jobApplication.jobApplications.domain.entities.ApplicationStage;
import com.jobApplication.jobApplications.domain.entities.Pipeline;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.UUID;

public record JobApplicationDto(
        UUID id,
        String companyName,
        String roleTitle,
        String jobUrl,
        String location,
        String notes,
        LocalDateTime nextFollowUpDate,
        LocalDateTime appliedDate,
        ApplicationStage applicationStage,
        ApplicationPriority applicationPriority
) {

}
