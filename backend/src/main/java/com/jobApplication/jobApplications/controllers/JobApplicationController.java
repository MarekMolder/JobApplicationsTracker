package com.jobApplication.jobApplications.controllers;

import com.jobApplication.jobApplications.domain.dto.JobApplicationDto;
import com.jobApplication.jobApplications.domain.entities.JobApplication;
import com.jobApplication.jobApplications.mappers.JobApplicationMapper;
import com.jobApplication.jobApplications.services.JobApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping(path = "/pipelines/{pipeline_id}/applications")
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;
    private final JobApplicationMapper jobApplicationMapper;

    public JobApplicationController(JobApplicationService jobApplicationService, JobApplicationMapper jobApplicationMapper) {
        this.jobApplicationService = jobApplicationService;
        this.jobApplicationMapper = jobApplicationMapper;
    }

    @GetMapping
    public List<JobApplicationDto> listJobApplications(@PathVariable("pipeline_id") UUID pipelineId) {
        return jobApplicationService.listJobApplications(pipelineId)
                .stream()
                .map(jobApplicationMapper::toDto)
                .toList();
    }

    @PostMapping
    public JobApplicationDto createJobApplication(
            @PathVariable("pipeline_id") UUID pipelineId,
            @RequestBody JobApplicationDto jobApplicationDto
    ) {
        JobApplication createdJobApplication = jobApplicationService.createJobApplication(pipelineId, jobApplicationMapper.fromDto(jobApplicationDto));

        return jobApplicationMapper.toDto(createdJobApplication);
    }

    @GetMapping(path = "/{application_id}")
    public Optional<JobApplicationDto> getJobApplication(
            @PathVariable("pipeline_id") UUID pipelineId,
            @PathVariable("application_id") UUID jobApplicationId
    ) {
        return jobApplicationService.getJobApplication(pipelineId, jobApplicationId).map(jobApplicationMapper::toDto);
    }

    @PutMapping(path = "/{application_id}")
    public JobApplicationDto updateJobApplication(
            @PathVariable("pipeline_id") UUID pipelineId,
            @PathVariable("application_id") UUID jobApplicationId,
            @RequestBody JobApplicationDto jobApplicationDto
    ) {
        JobApplication updatedJobApplication = jobApplicationService.updateJobApplication(pipelineId, jobApplicationId, jobApplicationMapper.fromDto(jobApplicationDto));

        return jobApplicationMapper.toDto(updatedJobApplication);
    }

    @DeleteMapping(path = "/{application_id}")
    public void deleteJobApplication(
            @PathVariable("pipeline_id") UUID pipelineId,
            @PathVariable("application_id") UUID jobApplicationId
    ) {
        jobApplicationService.deleteJobApplication(pipelineId, jobApplicationId);
    }
}
