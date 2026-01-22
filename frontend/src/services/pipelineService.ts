import * as pipelineApi from '../api/pipelineApi';
import type { Pipeline, PipelineFormData } from '../types/pipeline.types';

/**
 * Get all pipelines
 * This service function can add business logic like sorting, filtering, etc.
 * @returns Promise with array of Pipeline objects
 */
export const getAllPipelines = async (): Promise<Pipeline[]> => {
  const pipelines = await pipelineApi.getAllPipelines();

  return pipelines;
};

/**
 * Get a single pipeline by ID
 * @param pipelineId - UUID of the pipeline
 * @returns Promise with Pipeline object or null if not found
 */
export const getPipelineById = async (pipelineId: string): Promise<Pipeline | null> => {
  return await pipelineApi.getPipelineById(pipelineId);
};

/**
 * Create a new pipeline
 * This service function can add validation, data transformation, etc.
 * @param pipelineData - Pipeline form data
 * @returns Promise with created Pipeline object
 */
export const createPipeline = async (pipelineData: PipelineFormData): Promise<Pipeline> => {

  const cleanedData: PipelineFormData = {
    title: pipelineData.title.trim(),
    description: pipelineData.description.trim(),
  };
  
  return await pipelineApi.createPipeline(cleanedData);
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
  const cleanedData: PipelineFormData = {
    id: pipelineData.id, // Include ID for backend validation
    title: pipelineData.title.trim(),
    description: pipelineData.description.trim(),
  };
  
  return await pipelineApi.updatePipeline(pipelineId, cleanedData);
};

/**
 * Delete a pipeline
 * @param pipelineId - UUID of the pipeline to delete
 * @returns Promise that resolves when deletion is complete
 */
export const deletePipeline = async (pipelineId: string): Promise<void> => {

  await pipelineApi.deletePipeline(pipelineId);
};