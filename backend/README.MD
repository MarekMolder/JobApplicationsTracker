# Job Application Tracker API

## Overview
The Job Application Tracker API is a Spring Boot–based REST application designed to help users organize and manage their job and internship applications.  
Users can group applications into pipelines (e.g. “Summer 2026 Internships”, “Backend Roles”), track application stages, set priorities, and view progress statistics.

This project focuses on clean REST API design, relational data modeling, validation, and business logic implementation.

---

## Core Concepts

### Pipeline
A **Pipeline** represents a collection of job applications grouped together for organizational purposes.  
Examples:
- “Summer 2026 Internships”
- “Backend Developer Roles”
- “Tallinn Companies”

Each pipeline contains multiple job applications.

### Job Application
A **Job Application** represents a single application entry inside a pipeline.  
It stores key information such as company name, role, application stage, priority, and follow-up dates.

---

## User Stories & Acceptance Criteria

### Create Pipelines
As a job seeker, I want to create multiple pipelines so that I can organize applications by job search or role type.

**Acceptance Criteria**
- Users can create pipelines.
- A pipeline has a required title and an optional description.

---

### Update Pipelines
As a job seeker, I want to update pipeline details so that pipeline names remain relevant.

**Acceptance Criteria**
- Users can update pipeline title and description.

---

### Delete Pipelines
As a job seeker, I want to delete pipelines I no longer need.

**Acceptance Criteria**
- Users can delete pipelines.
- Pipeline deletion behavior (cascade delete or restriction) is explicitly defined.

---

### Create Job Applications
As a busy applicant, I want to quickly add new job applications to a pipeline so that I don’t lose track of opportunities.

**Acceptance Criteria**
- Users can create job applications within a pipeline.
- Each application includes:
    - company name (required)
    - role title (required)
    - application stage (required)
    - priority (required)
    - applied date (optional)
    - follow-up date (optional)
    - notes, job link, location (optional)

---

### Update Job Applications
As a user, I want to update application details so that information remains accurate.

**Acceptance Criteria**
- Users can update all editable fields of a job application.

---

### Delete Job Applications
As a user prone to mistakes, I want to delete applications created by accident.

**Acceptance Criteria**
- Users can delete job applications from a pipeline.

---

### Track Application Stage
As a user, I want to move applications through different stages so that I can track my job search progress.

**Acceptance Criteria**
- Application stage can be updated at any time.
- Stage must be a valid enum value.

---

### View Pipeline Progress
As a motivated user, I want to view statistics for my pipelines so that I understand how my job search is progressing.

**Acceptance Criteria**
- Users can view pipeline statistics including:
    - total application count
    - application count per stage
    - interview rate
    - offer rate

---

## Domain Model

### Pipeline
- title (required)
- description (optional)

### JobApplications
- companyName (required)
- roleTitle (required)
- jobUrl (optional)
- location (optional)
- notes (optional)
- appliedDate (optional)
- nextFollowUpDate (optional)
- stage (required)
- priority (required)

### ApplicationStage (Enum)
- SAVED
- APPLIED
- INTERVIEW
- OFFER
- REJECTED
- WITHDRAWN

### ApplicationPriority (Enum)
- HIGH
- MEDIUM
- LOW

---

## REST API Endpoints

### Pipelines
- GET /pipelines
- POST /pipelines
- GET /pipelines/{pipelineId}
- PUT /pipelines/{pipelineId}
- DELETE /pipelines/{pipelineId}

### Job Applications
- GET /pipelines/{pipelineId}/applications
- POST /pipelines/{pipelineId}/applications
- GET /pipelines/{pipelineId}/applications/{applicationId}
- PUT /pipelines/{pipelineId}/applications/{applicationId}
- DELETE /pipelines/{pipelineId}/applications/{applicationId}

### Pipeline Statistics
- GET /pipelines/{pipelineId}/stats

---

## Validation Rules
- companyName and roleTitle must not be blank.
- application stage and priority must be valid enum values.
- nextFollowUpDate must not be earlier than appliedDate (if both are provided).
- appliedDate is recommended when stage is APPLIED or beyond.

---

## Technologies Used
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- PostgreSQL
- Maven

---

## Purpose
This project was built to demonstrate backend development skills including REST API design, relational data modeling, business logic implementation, and clean application architecture using Spring Boot.
