package com.jobApplication.jobApplications.services.impl;

import com.jobApplication.jobApplications.domain.entities.ApplicationPriority;
import com.jobApplication.jobApplications.domain.entities.ApplicationStage;
import com.jobApplication.jobApplications.domain.entities.JobApplication;
import com.jobApplication.jobApplications.domain.entities.Pipeline;
import com.jobApplication.jobApplications.repositories.JobApplicationRepository;
import com.jobApplication.jobApplications.repositories.PipelineRepository;
import com.jobApplication.jobApplications.services.JobApplicationService;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@Service
public class JobApplicationServiceImpl implements JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final PipelineRepository pipelineRepository;

    public JobApplicationServiceImpl(JobApplicationRepository jobApplicationRepository, PipelineRepository pipelineRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.pipelineRepository = pipelineRepository;
    }

    @Override
    public List<JobApplication> listJobApplications(UUID pipelineId) {
        return jobApplicationRepository.findByPipelineId(pipelineId);
    }

    @Transactional
    @Override
    public JobApplication createJobApplication(UUID pipelineId, JobApplication jobApplication) {
        if(null != jobApplication.getId()) {
            throw new IllegalArgumentException("Task already has an ID!");
        }

        if(null == jobApplication.getCompanyName() || jobApplication.getCompanyName().isBlank()) {
            throw new IllegalArgumentException("Task must have a companyName");
        }

        if(null == jobApplication.getRoleTitle()  || jobApplication.getRoleTitle() .isBlank()) {
            throw new IllegalArgumentException("Task must have a role title");
        }

        ApplicationPriority priority =
        Optional.ofNullable(jobApplication.getApplicationPriority()).orElse(ApplicationPriority.MEDIUM);

        ApplicationStage stage =
        Optional.ofNullable(jobApplication.getApplicationStage()).orElse(ApplicationStage.APPLIED);

        Pipeline pipeline = pipelineRepository.findById(pipelineId)
                .orElseThrow(() -> new IllegalArgumentException("Invalid Pipeline ID provided!"));

        LocalDateTime now = LocalDateTime.now();

        JobApplication jobApplicationToSave = new JobApplication(
                null,
                jobApplication.getCompanyName(),
                jobApplication.getRoleTitle(),
                jobApplication.getJobUrl(),
                jobApplication.getLocation(),
                jobApplication.getNotes(),
                jobApplication.getNextFollowUpDate(),
                jobApplication.getAppliedDate(),
                stage,
                priority,
                pipeline,
                now,
                now
        );

        return jobApplicationRepository.save(jobApplicationToSave);
    }

    @Override
    public Optional<JobApplication> getJobApplication(UUID pipelineId, UUID jobApplicationId) {
        return jobApplicationRepository.findByPipelineIdAndId(pipelineId, jobApplicationId);
    }

    @Transactional
    @Override
    public JobApplication updateJobApplication(UUID pipelineId, UUID jobApplicationId, JobApplication jobApplication) {
        if(null == jobApplication.getId()) {
            throw new IllegalArgumentException("Job application must have an ID!");
        }

        if(!Objects.equals(jobApplicationId, jobApplication.getId())) {
            throw new IllegalArgumentException("Job application IDs do not match");
        }

        if(null == jobApplication.getApplicationPriority()) {
            throw new IllegalArgumentException("Job application must have a valid priority");
        }

        if(null == jobApplication.getApplicationStage()) {
            throw new IllegalArgumentException("Job application must have a valid status");
        }

        JobApplication existingJobApplication = jobApplicationRepository.findByPipelineIdAndId(pipelineId, jobApplicationId)
                .orElseThrow(() -> new IllegalArgumentException("JobApplications not found!"));

        existingJobApplication.setCompanyName(jobApplication.getCompanyName());
        existingJobApplication.setRoleTitle(jobApplication.getRoleTitle());
        existingJobApplication.setJobUrl(jobApplication.getJobUrl());
        existingJobApplication.setLocation(jobApplication.getLocation());
        existingJobApplication.setNotes(jobApplication.getNotes());
        existingJobApplication.setNextFollowUpDate(jobApplication.getNextFollowUpDate());
        existingJobApplication.setAppliedDate(jobApplication.getAppliedDate());
        existingJobApplication.setApplicationPriority(jobApplication.getApplicationPriority());
        existingJobApplication.setApplicationStage(jobApplication.getApplicationStage());
        existingJobApplication.setUpdated(LocalDateTime.now());

        return jobApplicationRepository.save(existingJobApplication);
    }

    @Transactional
    @Override
    public void deleteJobApplication(UUID pipelineId, UUID jobApplicationId) {
        jobApplicationRepository.deleteByPipelineIdAndId(pipelineId, jobApplicationId);
    }
}
