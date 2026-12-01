export type DurationEstimate = '30 min' | '1 hr' | '2 hrs' | '3+ hrs' | 'TBD';
export type ServiceType = 'Video Call' | 'Phone Call' | 'In-Person';
export type PatientLanguage = 'Spanish - General' | 'Spanish - Medical Terminology' | 'Spanish - Specific Dialect';

export interface RequestInterpreterFormData {
  dateNeeded: string; // YYYY-MM-DD
  timeNeeded: string; // HH:MM
  durationEstimate: DurationEstimate;
  serviceType: ServiceType;
  medicalSpecialty?: string;
  patientLanguage: PatientLanguage;
  patientNameOrId?: string;
  providerName: string;
  organizationName: string;
  providerEmail: string;
  providerPhone: string;
  specialInstructions?: string;
  preferredQualifications?: string[]; // Array of qualification names
  costAcknowledgment: boolean;
}

export interface InterpreterRequest extends RequestInterpreterFormData {
  id: string; // UUID
  requestId: string; // Human-readable ID (REQ-000001)
  status: 'pending' | 'matched' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}
