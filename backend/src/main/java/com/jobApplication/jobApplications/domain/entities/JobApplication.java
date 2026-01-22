package com.jobApplication.jobApplications.domain.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "job_applications")
public class JobApplication {

    @Id
    @GeneratedValue(strategy =  GenerationType.UUID)
    @Column(name = "id", updatable = false, nullable = false)
    private UUID id;

    @Column(name = "company_name", nullable = false)
    private String companyName;

    @Column(name = "role_title", nullable = false)
    private String roleTitle;

    @Column(name = "job_url")
    private String jobUrl;

    @Column(name = "location")
    private String location;

    @Column(name = "notes", columnDefinition = "text")
    private String notes;

    @Column(name = "next_follow_up_date")
    private LocalDateTime nextFollowUpDate;

    @Column(name = "applied_date")
    private LocalDateTime appliedDate;

    @Enumerated(EnumType.STRING)
    @Column(name = "application_stage", nullable = false)
    private ApplicationStage applicationStage;

    @Enumerated(EnumType.STRING)
    @Column(name = "application_priority", nullable = false)
    private ApplicationPriority applicationPriority;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pipeline_id", nullable = false)
    private Pipeline pipeline;

    @Column(name = "created", nullable = false)
    private LocalDateTime created;

    @Column(name = "updated", nullable = false)
    private LocalDateTime updated;
}
