package com.jobApplication.jobApplications.mappers;

import com.jobApplication.jobApplications.domain.dto.PipelineDto;
import com.jobApplication.jobApplications.domain.entities.Pipeline;

public interface PipelineMapper {

    Pipeline fromDto(PipelineDto pipelineDto);

    PipelineDto toDto(Pipeline pipeline);
}
