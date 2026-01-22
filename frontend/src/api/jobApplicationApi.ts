import { apiClient } from './apiClient';
import {
  JOB_APPLICATIONS_ENDPOINT,
  JOB_APPLICATION_BY_ID,
} from '../constants/apiEndpoints';
import type { JobApplication, JobApplicationFormData } from '../types/jobApplication.types';

/**
 * Get all job applications for a specific pipeline
 * @param pipelineId - UUID of the pipeline
 * @returns Promise with array of JobApplication objects
 */
export const getJobApplicationsByPipeline = async (
  pipelineId: string
): Promise<JobApplication[]> => {
  const response = await apiClient.get<JobApplication[]>(
    JOB_APPLICATIONS_ENDPOINT(pipelineId)
  );
  return response.data;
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
  try {
    const response = await apiClient.get<JobApplication>(
      JOB_APPLICATION_BY_ID(pipelineId, applicationId)
    );
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return null;
    }
    throw error;
  }
};

/**
 * Create a new job application
 * @param pipelineId - UUID of the pipeline
 * @param applicationData - Job application form data
 * @returns Promise with created JobApplication object
 */
export const createJobApplication = async (
  pipelineId: string,
  applicationData: JobApplicationFormData
): Promise<JobApplication> => {
  const response = await apiClient.post<JobApplication>(
    JOB_APPLICATIONS_ENDPOINT(pipelineId),
    applicationData
  );
  return response.data;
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
  const response = await apiClient.put<JobApplication>(
    JOB_APPLICATION_BY_ID(pipelineId, applicationId),
    applicationData
  );
  return response.data;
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
  await apiClient.delete(JOB_APPLICATION_BY_ID(pipelineId, applicationId));
};
