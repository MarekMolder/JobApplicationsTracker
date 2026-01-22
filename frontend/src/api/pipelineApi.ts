import { apiClient } from './apiClient';
import { PIPELINES_ENDPOINT, PIPELINE_BY_ID } from '../constants/apiEndpoints';
import type { Pipeline, PipelineFormData } from '../types/pipeline.types';

/**
 * Get all pipelines
 * @returns Promise with array of Pipeline objects
 */
export const getAllPipelines = async (): Promise<Pipeline[]> => {
  const response = await apiClient.get<Pipeline[]>(PIPELINES_ENDPOINT);
  return response.data;
};

/**
 * Get a single pipeline by ID
 * @param pipelineId - UUID of the pipeline
 * @returns Promise with Pipeline object or null if not found
 */
export const getPipelineById = async (pipelineId: string): Promise<Pipeline | null> => {
  try {
    const response = await apiClient.get<Pipeline>(PIPELINE_BY_ID(pipelineId));
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return null;
    }
    throw error;
  }
};

/**
 * Create a new pipeline
 * @param pipelineData - Pipeline form data (title, description)
 * @returns Promise with created Pipeline object
 */
export const createPipeline = async (pipelineData: PipelineFormData): Promise<Pipeline> => {
  const response = await apiClient.post<Pipeline>(PIPELINES_ENDPOINT, pipelineData);
  return response.data;
};

/**
 * Update an existing pipeline
 * @param pipelineId - UUID of the pipeline to update
 * @param pipelineData - Updated pipeline form data
 * @returns Promise with updated Pipeline object
 */
export const updatePipeline = async (
  pipelineId: string,
  pipelineData: PipelineFormData
): Promise<Pipeline> => {
  const response = await apiClient.put<Pipeline>(
    PIPELINE_BY_ID(pipelineId),
    pipelineData
  );
  return response.data;
};

/**
 * Delete a pipeline
 * @param pipelineId - UUID of the pipeline to delete
 * @returns Promise that resolves when deletion is complete
 */
export const deletePipeline = async (pipelineId: string): Promise<void> => {
  await apiClient.delete(PIPELINE_BY_ID(pipelineId));
};
