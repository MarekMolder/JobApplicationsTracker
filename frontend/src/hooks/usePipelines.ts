import { useState, useEffect } from 'react';
import * as pipelineService from '../services/pipelineService';
import type { Pipeline, PipelineFormData } from '../types/pipeline.types';

/**
 * Custom hook for managing pipelines
 * Handles loading state, error state, and CRUD operations
 * 
 * @returns Object containing pipelines, loading state, error state, and CRUD functions
 */
export const usePipelines = () => {
  const [pipelines, setPipelines] = useState<Pipeline[]>([]);
  
  const [loading, setLoading] = useState<boolean>(false);
  
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPipelines();
  }, []);

  /**
   * Load all pipelines from the API
   */
  const loadPipelines = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await pipelineService.getAllPipelines();
      setPipelines(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load pipelines');
      console.error('Error loading pipelines:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create a new pipeline
   */
  const createPipeline = async (pipelineData: PipelineFormData) => {
    try {
      setLoading(true);
      setError(null);
      const newPipeline = await pipelineService.createPipeline(pipelineData);
      setPipelines((prev) => [...prev, newPipeline]);
      return newPipeline;
    } catch (err: any) {
      setError(err.message || 'Failed to create pipeline');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update an existing pipeline
   */
  const updatePipeline = async (pipelineId: string, pipelineData: PipelineFormData) => {
    try {
      setLoading(true);
      setError(null);
      const updatedPipeline = await pipelineService.updatePipeline(pipelineId, pipelineData);
      setPipelines((prev) =>
        prev.map((p) => (p.id === pipelineId ? updatedPipeline : p))
      );
      return updatedPipeline;
    } catch (err: any) {
      setError(err.message || 'Failed to update pipeline');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete a pipeline
   */
  const deletePipeline = async (pipelineId: string) => {
    try {
      setLoading(true);
      setError(null);
      await pipelineService.deletePipeline(pipelineId);
      setPipelines((prev) => prev.filter((p) => p.id !== pipelineId));
    } catch (err: any) {
      setError(err.message || 'Failed to delete pipeline');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    pipelines,
    loading,
    error,
    loadPipelines,
    createPipeline,
    updatePipeline,
    deletePipeline,
  };
};
