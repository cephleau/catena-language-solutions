import { NextRequest, NextResponse } from 'next/server';
import { requestInterpreterSchema, RequestInterpreterFormType } from '@/lib/schemas/request-interpreter';
import { createInterpreterRequest } from '@/lib/db/interpreter-requests';
import { sendRequestNotification } from '@/lib/email/send-request-notification';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validatedData = requestInterpreterSchema.parse(body) as RequestInterpreterFormType;

    // Create database record
    const { id, requestId } = await createInterpreterRequest(validatedData);

    // Send email notification
    await sendRequestNotification(requestId, validatedData);

    return NextResponse.json(
      {
        success: true,
        requestId,
        message: "Request submitted successfully. We'll contact you within 1 hour.",
        data: {
          id,
          requestId,
          dateNeeded: validatedData.dateNeeded,
          createdAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing interpreter request:', error);

    // Handle validation errors
    if (error instanceof Error && error.message.includes('validation')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed. Please check all required fields.',
        },
        { status: 400 }
      );
    }

    // Handle Zod validation errors
    if (error instanceof Error && 'errors' in error) {
      return NextResponse.json(
        {
          success: false,
          error: 'Form validation failed',
          details: error,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process request. Please try again later.',
      },
      { status: 500 }
    );
  }
}
