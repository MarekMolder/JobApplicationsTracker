// TypeScript types/interfaces for Pipeline
import type { JobApplication } from './jobApplication.types';

// Pipeline type matching backend PipelineDto
export interface Pipeline {
  id: string; // UUID as string in TypeScript
  title: string;
  description: string;
  count: number;
  progress: number;
  jobApplications: JobApplication[];
}

// Form data for creating/editing pipeline
export interface PipelineFormData {
  id?: string; // UUID as string - required for updates, not for creates
  title: string;
  description: string;
}
