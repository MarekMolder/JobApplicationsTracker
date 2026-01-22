import * as jobApplicationApi from '../api/jobApplicationApi';
import type { JobApplication, JobApplicationFormData } from '../types/jobApplication.types';

/**
 * Get all job applications for a specific pipeline
 * This service function can add business logic like sorting, filtering, etc.
 * @param pipelineId - UUID of the pipeline
 * @returns Promise with array of JobApplication objects
 */
export const getJobApplicationsByPipeline = async (
  pipelineId: string
): Promise<JobApplication[]> => {
  const applications = await jobApplicationApi.getJobApplicationsByPipeline(pipelineId);

  return applications;
};

/**
 * Get a single job application by ID
 * @param pipelineId - UUID of the pipeline
 * @param applicationId - UUID of the job application
 * @returns Promise with JobApplication object or null if not found
 */
export const getJobApplicationById = async (
  pipelineId: string,
  applicationId: string
): Promise<JobApplication | null> => {
  return await jobApplicationApi.getJobApplicationById(pipelineId, applicationId);
};

/**
 * Create a new job application
 * This service function can add validation, data transformation, etc.
 * @param pipelineId - UUID of the pipeline
 * @param applicationData - Job application form data
 * @returns Promise with created JobApplication object
 */
export const createJobApplication = async (
  pipelineId: string,
  applicationData: JobApplicationFormData
): Promise<JobApplication> => {
  
  const cleanedData: JobApplicationFormData = {
    ...applicationData,
    companyName: applicationData.companyName.trim(),
    roleTitle: applicationData.roleTitle.trim(),
    jobUrl: applicationData.jobUrl?.trim() || undefined,
    location: applicationData.location?.trim() || undefined,
    notes: applicationData.notes?.trim() || undefined,
  };
  
  return await jobApplicationApi.createJobApplication(pipelineId, cleanedData);
};

/**
 * Update an existing job application
 * @param pipelineId - UUID of the pipeline
 * @param applicationId - UUID of the job application to update
 * @param applicationData - Updated job application form data
 * @returns Promise with updated JobApplication object
 */
export const updateJobApplication = async (
  pipelineId: string,
  applicationId: string,
  applicationData: JobApplicationFormData
): Promise<JobApplication> => {
  const cleanedData: JobApplicationFormData = {
    ...applicationData,
    id: applicationData.id, // Include ID for backend validation
    companyName: applicationData.companyName.trim(),
    roleTitle: applicationData.roleTitle.trim(),
    jobUrl: applicationData.jobUrl?.trim() || undefined,
    location: applicationData.location?.trim() || undefined,
    notes: applicationData.notes?.trim() || undefined,
  };
  
  return await jobApplicationApi.updateJobApplication(pipelineId, applicationId, cleanedData);
};

/**
 * Delete a job application
 * @param pipelineId - UUID of the pipeline
 * @param applicationId - UUID of the job application to delete
 * @returns Promise that resolves when deletion is complete
 */
export const deleteJobApplication = async (
  pipelineId: string,
  applicationId: string
): Promise<void> => {

  await jobApplicationApi.deleteJobApplication(pipelineId, applicationId);
};