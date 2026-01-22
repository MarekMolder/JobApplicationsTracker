// TypeScript types/interfaces for Job Application
import { ApplicationStage, ApplicationPriority } from './common.types';

// JobApplication type matching backend JobApplicationDto
export interface JobApplication {
  id: string; // UUID as string in TypeScript
  companyName: string;
  roleTitle: string;
  jobUrl: string | null;
  location: string | null;
  notes: string | null;
  nextFollowUpDate: string | null; // ISO date string
  appliedDate: string | null; // ISO date string
  applicationStage: ApplicationStage;
  applicationPriority: ApplicationPriority;
}

// Form data for creating/editing job application
export interface JobApplicationFormData {
  id?: string; // UUID as string - required for updates, not for creates
  companyName: string;
  roleTitle: string;
  jobUrl?: string;
  location?: string;
  notes?: string;
  nextFollowUpDate?: string; // ISO date string
  appliedDate?: string; // ISO date string
  applicationStage: ApplicationStage;
  applicationPriority: ApplicationPriority;
  pipelineId: string; // UUID as string
}
