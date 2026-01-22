package com.jobApplication.jobApplications.domain.dto;

import jakarta.persistence.*;

import java.util.List;
import java.util.UUID;

public record PipelineDto(
        UUID id,
        String title,
        String description,
        Integer count,
        Double progress,
        List<JobApplicationDto> jobApplications
) {


}
