// Base URL for the backend API
export const API_BASE_URL = 'http://localhost:8080';

// Pipeline endpoints
export const PIPELINES_ENDPOINT = '/pipelines';
export const PIPELINE_BY_ID = (pipelineId: string) => `/pipelines/${pipelineId}`;

// Job Application endpoints
export const JOB_APPLICATIONS_ENDPOINT = (pipelineId: string) => 
  `/pipelines/${pipelineId}/applications`;
export const JOB_APPLICATION_BY_ID = (pipelineId: string, applicationId: string) => 
  `/pipelines/${pipelineId}/applications/${applicationId}`;
