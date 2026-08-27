import { Resend } from 'resend';
import { RequestInterpreterFormData } from '@/lib/types/request-interpreter';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendRequestNotification(
  requestId: string,
  data: RequestInterpreterFormData
): Promise<void> {
  const formattedDate = new Date(data.dateNeeded).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const emailBody = `
NEW INTERPRETATION REQUEST RECEIVED

Request ID: ${requestId}

APPOINTMENT DETAILS:
- Date: ${formattedDate}
- Time: ${data.timeNeeded}
- Duration: ${data.durationEstimate}
- Service Type: ${data.serviceType}
- Medical Specialty: ${data.medicalSpecialty || 'Not specified'}
- Patient Language: ${data.patientLanguage}

PROVIDER INFORMATION:
- Name: ${data.providerName}
- Organization: ${data.organizationName}
- Email: ${data.providerEmail}
- Phone: ${data.providerPhone}

ADDITIONAL INFO:
- Patient ID: ${data.patientNameOrId || 'Not provided'}
- Special Instructions: ${data.specialInstructions || 'None'}
- Preferred Qualifications: ${data.preferredQualifications?.join(', ') || 'None specified'}

RATE: $75/hour

Next steps:
1. Review the request details
2. Match with appropriate interpreter
3. Contact provider to confirm
4. Send appointment confirmation

---
Catena Language Solutions
`;

  try {
    await resend.emails.send({
      from: 'requests@catenalanguagepartners.com',
      to: process.env.NOTIFICATION_EMAIL || 'cephleau@gmail.com',
      subject: `[NEW REQUEST] Spanish Medical Interpretation - ${data.providerName}`,
      text: emailBody,
    });
  } catch (error) {
    console.error('Failed to send request notification:', error);
    throw new Error('Email notification failed');
  }
}
