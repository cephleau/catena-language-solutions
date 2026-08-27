import { createClient } from '@supabase/supabase-js';
import { RequestInterpreterFormData, InterpreterRequest } from '@/lib/types/request-interpreter';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Generate a human-readable request ID
 * Format: REQ-XXXXXX (6 digits, zero-padded)
 */
async function generateRequestId(): Promise<string> {
  const result = await supabase
    .from('interpreter_requests')
    .select('id', { count: 'exact', head: true });
  
  const nextNumber = (result.count || 0) + 1;
  return `REQ-${String(nextNumber).padStart(6, '0')}`;
}

/**
 * Insert a new interpreter request into the database
 */
export async function createInterpreterRequest(
  data: RequestInterpreterFormData
): Promise<{ id: string; requestId: string }> {
  const requestId = await generateRequestId();

  const { data: inserted, error } = await supabase
    .from('interpreter_requests')
    .insert([
      {
        request_id: requestId,
        date_needed: data.dateNeeded,
        time_needed: data.timeNeeded,
        duration_estimate: data.durationEstimate,
        service_type: data.serviceType,
        medical_specialty: data.medicalSpecialty || null,
        patient_language: data.patientLanguage,
        patient_name_or_id: data.patientNameOrId || null,
        provider_name: data.providerName,
        organization_name: data.organizationName,
        provider_email: data.providerEmail,
        provider_phone: data.providerPhone,
        special_instructions: data.specialInstructions || null,
        preferred_qualifications: data.preferredQualifications || [],
        status: 'pending',
      },
    ])
    .select('id, request_id')
    .single();

  if (error) {
    throw new Error(`Failed to create interpreter request: ${error.message}`);
  }

  return {
    id: inserted.id,
    requestId: inserted.request_id,
  };
}

/**
 * Fetch a request by ID
 */
export async function getInterpreterRequest(requestId: string): Promise<InterpreterRequest | null> {
  const { data, error } = await supabase
    .from('interpreter_requests')
    .select('*')
    .eq('request_id', requestId)
    .single();

  if (error && error.code !== 'PGRST116') {
    throw new Error(`Failed to fetch interpreter request: ${error.message}`);
  }

  return data || null;
}
