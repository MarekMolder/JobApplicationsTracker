package com.jobApplication.jobApplications.services;

import com.jobApplication.jobApplications.domain.entities.Pipeline;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface PipelineService {
    List<Pipeline> listPipeline();

    Pipeline createPipeline(Pipeline pipeline);

    Optional<Pipeline> getPipeline(UUID id);

    Pipeline updatePipeline(UUID pipelineId, Pipeline pipeline);

    void deletePipeline(UUID pipelineId);
}
