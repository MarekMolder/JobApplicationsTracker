package com.jobApplication.jobApplications.repositories;

import com.jobApplication.jobApplications.domain.entities.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, UUID> {
    List<JobApplication> findByPipelineId(UUID pipelineId);

    Optional<JobApplication> findByPipelineIdAndId(UUID pipelineId, UUID id);

    void deleteByPipelineIdAndId(UUID pipelineId, UUID id);
}
