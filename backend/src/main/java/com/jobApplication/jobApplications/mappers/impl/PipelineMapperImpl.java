package com.jobApplication.jobApplications.mappers.impl;

import com.jobApplication.jobApplications.domain.dto.PipelineDto;
import com.jobApplication.jobApplications.domain.entities.ApplicationStage;
import com.jobApplication.jobApplications.domain.entities.JobApplication;
import com.jobApplication.jobApplications.domain.entities.Pipeline;
import com.jobApplication.jobApplications.mappers.JobApplicationMapper;
import com.jobApplication.jobApplications.mappers.PipelineMapper;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
public class PipelineMapperImpl implements PipelineMapper {

    private final JobApplicationMapper jobApplicationMapper;

    public PipelineMapperImpl(JobApplicationMapper jobApplicationMapper) {
        this.jobApplicationMapper = jobApplicationMapper;
    }

    @Override
    public Pipeline fromDto(PipelineDto pipelineDto) {
        return new Pipeline(
                pipelineDto.id(),
                pipelineDto.title(),
                pipelineDto.description(),
                Optional.ofNullable(pipelineDto.jobApplications())
                        .map(jobApplications -> jobApplications.stream()
                                .map(jobApplicationMapper::fromDto)
                                .toList()
                        ).orElse(null),
                null,
                null
        );
    }

    @Override
    public PipelineDto toDto(Pipeline pipeline) {
        return new PipelineDto(
                pipeline.getId(),
                pipeline.getTitle(),
                pipeline.getDescription(),
                Optional.ofNullable(pipeline.getJobApplications())
                        .map(List::size)
                        .orElse(0),
                calculateJobApplicationListProgress(pipeline.getJobApplications()),
                Optional.ofNullable(pipeline.getJobApplications())
                        .map(jobApplications ->
                                jobApplications.stream().map(jobApplicationMapper::toDto).toList()
                        ).orElse(null)
        );
    }

    private Double calculateJobApplicationListProgress(List<JobApplication> jobApplications) {
        if (null == jobApplications) {
            return null;
        }

        long closedJobApplicationCount = jobApplications.stream().filter(jobApplication ->
                ApplicationStage.REJECTED == jobApplication.getApplicationStage() ||
                        ApplicationStage.OFFER == jobApplication.getApplicationStage() ||
                        ApplicationStage.WITHDRAWN == jobApplication.getApplicationStage()
        ).count();

        return (double) closedJobApplicationCount / jobApplications.size();
    }
}
