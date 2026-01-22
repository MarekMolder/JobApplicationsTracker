package com.jobApplication.jobApplications.repositories;

import com.jobApplication.jobApplications.domain.entities.Pipeline;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface PipelineRepository extends JpaRepository<Pipeline, UUID> {

}
