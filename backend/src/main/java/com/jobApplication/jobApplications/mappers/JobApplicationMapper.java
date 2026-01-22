package com.jobApplication.jobApplications.mappers;

import com.jobApplication.jobApplications.domain.dto.JobApplicationDto;
import com.jobApplication.jobApplications.domain.entities.JobApplication;

public interface JobApplicationMapper {

    JobApplication fromDto(JobApplicationDto jobApplicationDto);

    JobApplicationDto toDto(JobApplication jobApplication);
}
