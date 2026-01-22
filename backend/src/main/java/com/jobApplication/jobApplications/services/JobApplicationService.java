package com.jobApplication.jobApplications.services;

import com.jobApplication.jobApplications.domain.entities.JobApplication;
import com.jobApplication.jobApplications.domain.entities.Pipeline;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface JobApplicationService {
    List<JobApplication> listJobApplications(UUID pipelineId);

    JobApplication createJobApplication(UUID pipelineId, JobApplication jobApplication);

    Optional<JobApplication> getJobApplication(UUID pipelineId, UUID jobApplicationId);

    JobApplication updateJobApplication(UUID pipelineId, UUID jobApplicationId, JobApplication jobApplication);

    void deleteJobApplication(UUID pipelineId, UUID jobApplicationId);
}
