import { z } from 'zod';
import { DurationEstimate, ServiceType, PatientLanguage } from '@/lib/types/request-interpreter';

const DURATION_OPTIONS: DurationEstimate[] = ['30 min', '1 hr', '2 hrs', '3+ hrs', 'TBD'];
const SERVICE_TYPES: ServiceType[] = ['Video Call', 'Phone Call', 'In-Person'];
const PATIENT_LANGUAGES: PatientLanguage[] = [
  'Spanish - General',
  'Spanish - Medical Terminology',
  'Spanish - Specific Dialect',
];
const QUALIFICATIONS = [
  'Cardiology',
  'Pediatrics',
  'Orthopedics',
  'Emergency',
  'Psychiatry',
  'Dental',
  'Other',
];

export const requestInterpreterSchema = z.object({
  dateNeeded: z.string().date('Invalid date format'),
  timeNeeded: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time format (HH:MM)'),
  durationEstimate: z.enum(DURATION_OPTIONS as [DurationEstimate, ...DurationEstimate[]]),
  serviceType: z.enum(SERVICE_TYPES as [ServiceType, ...ServiceType[]]),
  medicalSpecialty: z.string().max(255).optional().or(z.literal('')),
  patientLanguage: z.enum(PATIENT_LANGUAGES as [PatientLanguage, ...PatientLanguage[]]),
  patientNameOrId: z.string().max(100).optional().or(z.literal('')),
  providerName: z.string().min(1, 'Provider name is required').max(100),
  organizationName: z.string().min(1, 'Organization name is required').max(150),
  providerEmail: z.string().email('Invalid email address'),
  providerPhone: z.string().regex(/^\+?[\d\s\-()]{10,}$/, 'Invalid phone number'),
  specialInstructions: z.string().max(500).optional().or(z.literal('')),
  preferredQualifications: z
    .array(z.enum(QUALIFICATIONS as [string, ...string[]]))
    .optional()
    .default([]),
  costAcknowledgment: z.boolean().refine(val => val === true, {
    message: 'You must acknowledge the $75/hour rate',
  }),
}).refine(
  (data) => {
    // Ensure date is not in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(data.dateNeeded);
    return selectedDate >= today;
  },
  {
    message: 'Date cannot be in the past',
    path: ['dateNeeded'],
  }
).refine(
  (data) => {
    // Ensure date is not more than 90 days in the future
    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 90);
    const selectedDate = new Date(data.dateNeeded);
    return selectedDate <= maxDate;
  },
  {
    message: 'Date cannot be more than 90 days in the future',
    path: ['dateNeeded'],
  }
);

export type RequestInterpreterFormType = z.infer<typeof requestInterpreterSchema>;
