import { useState, useEffect } from 'react';
import * as jobApplicationService from '../services/jobApplicationService';
import type { JobApplication, JobApplicationFormData } from '../types/jobApplication.types';

/**
 * Custom hook for managing job applications for a specific pipeline
 * Handles loading state, error state, and CRUD operations
 * 
 * @param pipelineId - UUID of the pipeline to load job applications for
 * @returns Object containing job applications, loading state, error state, and CRUD functions
 */
export const useJobApplications = (pipelineId: string | null) => {
  const [jobApplications, setJobApplications] = useState<JobApplication[]>([]);
  
  const [loading, setLoading] = useState<boolean>(false);
  
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (pipelineId) {
      loadJobApplications();
    } else {
      // Reset state if no pipelineId
      setJobApplications([]);
      setError(null);
    }
  }, [pipelineId]);

  /**
   * Load all job applications for the current pipeline
   */
  const loadJobApplications = async () => {
    if (!pipelineId) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await jobApplicationService.getJobApplicationsByPipeline(pipelineId);
      setJobApplications(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load job applications');
      console.error('Error loading job applications:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create a new job application
   */
  const createJobApplication = async (applicationData: JobApplicationFormData) => {
    if (!pipelineId) {
      throw new Error('Pipeline ID is required');
    }
    
    try {
      setLoading(true);
      setError(null);
      const newApplication = await jobApplicationService.createJobApplication(
        pipelineId,
        applicationData
      );
      setJobApplications((prev) => [...prev, newApplication]);
      return newApplication;
    } catch (err: any) {
      setError(err.message || 'Failed to create job application');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update an existing job application
   */
  const updateJobApplication = async (
    applicationId: string,
    applicationData: JobApplicationFormData
  ) => {
    if (!pipelineId) {
      throw new Error('Pipeline ID is required');
    }
    
    try {
      setLoading(true);
      setError(null);
      const updatedApplication = await jobApplicationService.updateJobApplication(
        pipelineId,
        applicationId,
        applicationData
      );
      setJobApplications((prev) =>
        prev.map((app) => (app.id === applicationId ? updatedApplication : app))
      );
      return updatedApplication;
    } catch (err: any) {
      setError(err.message || 'Failed to update job application');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete a job application
   */
  const deleteJobApplication = async (applicationId: string) => {
    if (!pipelineId) {
      throw new Error('Pipeline ID is required');
    }
    
    try {
      setLoading(true);
      setError(null);
      await jobApplicationService.deleteJobApplication(pipelineId, applicationId);
      setJobApplications((prev) => prev.filter((app) => app.id !== applicationId));
    } catch (err: any) {
      setError(err.message || 'Failed to delete job application');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    jobApplications,
    loading,
    error,
    loadJobApplications,
    createJobApplication,
    updateJobApplication,
    deleteJobApplication,
  };
};
