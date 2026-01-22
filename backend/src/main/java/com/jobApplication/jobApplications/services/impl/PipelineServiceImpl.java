package com.jobApplication.jobApplications.services.impl;

import com.jobApplication.jobApplications.domain.entities.Pipeline;
import com.jobApplication.jobApplications.repositories.PipelineRepository;
import com.jobApplication.jobApplications.services.PipelineService;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@Service
public class PipelineServiceImpl implements PipelineService {

    private final PipelineRepository pipelineRepository;

    public PipelineServiceImpl(PipelineRepository pipelineRepository) {
        this.pipelineRepository = pipelineRepository;
    }

    @Override
    public List<Pipeline> listPipeline() {
        return pipelineRepository.findAll();
    }

    @Override
    public Pipeline createPipeline(Pipeline pipeline) {
        if(null != pipeline.getId()) {
            throw new IllegalArgumentException("Pipeline already has an ID!");
        }

        if(pipeline.getTitle() == null || pipeline.getTitle().isBlank()) {
            throw new IllegalArgumentException("Pipeline title must be present!");
        }

        LocalDateTime now = LocalDateTime.now();
        return pipelineRepository.save(new Pipeline(
                null,
                pipeline.getTitle(),
                pipeline.getDescription(),
                null,
                now,
                now
        ));
    }

    @Override
    public Optional<Pipeline> getPipeline(UUID id) {
        return pipelineRepository.findById(id);
    }

    @Transactional
    @Override
    public Pipeline updatePipeline(UUID pipelineId, Pipeline pipeline) {
        if(null == pipeline.getId()) {
            throw new IllegalArgumentException("Pipeline must have an ID!");
        }

        if(!Objects.equals(pipeline.getId(), pipelineId)) {
            throw new IllegalArgumentException("Attempting to change pipeline ID, this is not permitted!");
        }

        Pipeline existingPipeline = pipelineRepository.findById(pipelineId).orElseThrow(() ->
                new IllegalArgumentException("Pipeline not found!"));

        existingPipeline.setTitle(pipeline.getTitle());
        existingPipeline.setDescription(pipeline.getDescription());
        existingPipeline.setUpdated(LocalDateTime.now());
        return pipelineRepository.save(existingPipeline);
    }

    @Override
    public void deletePipeline(UUID pipelineId) {
        pipelineRepository.deleteById(pipelineId);
    }
}
