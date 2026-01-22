package com.jobApplication.jobApplications.mappers.impl;

import com.jobApplication.jobApplications.JobApplications;
import com.jobApplication.jobApplications.domain.dto.JobApplicationDto;
import com.jobApplication.jobApplications.domain.entities.ApplicationPriority;
import com.jobApplication.jobApplications.domain.entities.ApplicationStage;
import com.jobApplication.jobApplications.domain.entities.JobApplication;
import com.jobApplication.jobApplications.mappers.JobApplicationMapper;
import jakarta.persistence.Column;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.UUID;

@Component
public class JobApplicationMapperImpl implements JobApplicationMapper {

    @Override
    public JobApplication fromDto(JobApplicationDto jobApplicationDto) {
        return new JobApplication(
                jobApplicationDto.id(),
                jobApplicationDto.companyName(),
                jobApplicationDto.roleTitle(),
                jobApplicationDto.jobUrl(),
                jobApplicationDto.location(),
                jobApplicationDto.notes(),
                jobApplicationDto.nextFollowUpDate(),
                jobApplicationDto.appliedDate(),
                jobApplicationDto.applicationStage(),
                jobApplicationDto.applicationPriority(),
                null,
                null,
                null
        );
    }

    @Override
    public JobApplicationDto toDto(JobApplication jobApplication) {
        return new JobApplicationDto(
                jobApplication.getId(),
                jobApplication.getCompanyName(),
                jobApplication.getRoleTitle(),
                jobApplication.getJobUrl(),
                jobApplication.getLocation(),
                jobApplication.getNotes(),
                jobApplication.getNextFollowUpDate(),
                jobApplication.getAppliedDate(),
                jobApplication.getApplicationStage(),
                jobApplication.getApplicationPriority()
        );
    }
}
