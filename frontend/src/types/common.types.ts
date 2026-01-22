export const ApplicationStage = {
  SAVED: 'SAVED',
  APPLIED: 'APPLIED',
  INTERVIEW: 'INTERVIEW',
  OFFER: 'OFFER',
  REJECTED: 'REJECTED',
  WITHDRAWN: 'WITHDRAWN'
} as const;

export type ApplicationStage = typeof ApplicationStage[keyof typeof ApplicationStage];

export const ApplicationPriority = {
  HIGH: 'HIGH',
  MEDIUM: 'MEDIUM',
  LOW: 'LOW'
} as const;

export type ApplicationPriority = typeof ApplicationPriority[keyof typeof ApplicationPriority];
