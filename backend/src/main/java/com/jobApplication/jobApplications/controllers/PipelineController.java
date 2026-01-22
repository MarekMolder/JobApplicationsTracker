package com.jobApplication.jobApplications.controllers;

import com.jobApplication.jobApplications.domain.dto.PipelineDto;
import com.jobApplication.jobApplications.domain.entities.Pipeline;
import com.jobApplication.jobApplications.mappers.PipelineMapper;
import com.jobApplication.jobApplications.services.PipelineService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping(path = "/pipelines")
public class PipelineController {

    private final PipelineService pipelineService;
    private final PipelineMapper pipelineMapper;

    public PipelineController(PipelineService pipelineService, PipelineMapper pipelineMapper) {
        this.pipelineService = pipelineService;
        this.pipelineMapper = pipelineMapper;
    }

    @GetMapping
    public List<PipelineDto> listPipeline() {
        return pipelineService.listPipeline()
                .stream()
                .map(pipelineMapper::toDto)
                .toList();
    }

    @PostMapping
    public PipelineDto createPipeline(@RequestBody PipelineDto pipelineDto) {
        Pipeline createdPipeline = pipelineService.createPipeline(
                pipelineMapper.fromDto(pipelineDto)
        );

        return pipelineMapper.toDto(createdPipeline);
    }

    @GetMapping(path = "/{pipeline_id}")
    public Optional<PipelineDto> getPipeline(@PathVariable("pipeline_id") UUID pipelineId) {
        return pipelineService.getPipeline(pipelineId).map(pipelineMapper::toDto);
    }

    @PutMapping(path = "/{pipeline_id}")
    public PipelineDto updatePipeline(
            @PathVariable("pipeline_id") UUID pipelineId,
            @RequestBody PipelineDto pipelineDto
    ) {
        Pipeline updatedPipeline = pipelineService.updatePipeline(pipelineId, pipelineMapper.fromDto(pipelineDto));

        return pipelineMapper.toDto(updatedPipeline);
    }

    @DeleteMapping(path = "/{pipeline_id}")
    public void deletePipeline(@PathVariable("pipeline_id") UUID pipelineId) {
        pipelineService.deletePipeline(pipelineId);
    }
}
