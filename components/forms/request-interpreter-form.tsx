'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { requestInterpreterSchema, RequestInterpreterFormType } from '@/lib/schemas/request-interpreter';

const QUALIFICATIONS = [
  'Cardiology',
  'Pediatrics',
  'Orthopedics',
  'Emergency',
  'Psychiatry',
  'Dental',
  'Other',
];

export function RequestInterpreterForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<{ requestId: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RequestInterpreterFormType>({
    resolver: zodResolver(requestInterpreterSchema),
    mode: 'onBlur',
  });

  const selectedQualifications = watch('preferredQualifications') || [];

  async function onSubmit(data: RequestInterpreterFormType) {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/interpreter-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitError(result.error || 'Failed to submit request');
        return;
      }

      setSubmitSuccess(result.data);
    } catch (error) {
      setSubmitError('An error occurred. Please try again.');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  // Success screen
  if (submitSuccess) {
    return (
      <div className="text-center py-16">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Request Submitted!</h3>
        </div>

        <p className="text-xl font-mono text-teal-600 mb-2">Request ID: {submitSuccess.requestId}</p>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          We'll review your request and contact you within 1 hour to confirm and match you with a certified interpreter.
        </p>

        <a
          href="/"
          className="inline-block px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold rounded-lg hover:from-teal-600 hover:to-blue-700 transition-all"
        >
          Return to Home
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl p-8 md:p-12 shadow-sm border border-gray-200">
      {submitError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {submitError}
        </div>
      )}

      {/* Request Details Section */}
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Request Details</h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Needed <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              {...register('dateNeeded')}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            {errors.dateNeeded && (
              <p className="text-red-600 text-sm mt-1">{errors.dateNeeded.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Needed <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              {...register('timeNeeded')}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            {errors.timeNeeded && (
              <p className="text-red-600 text-sm mt-1">{errors.timeNeeded.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration Estimate <span className="text-red-500">*</span>
            </label>
            <select
              {...register('durationEstimate')}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="">Select duration...</option>
              <option value="30 min">30 minutes</option>
              <option value="1 hr">1 hour</option>
              <option value="2 hrs">2 hours</option>
              <option value="3+ hrs">3+ hours</option>
              <option value="TBD">TBD</option>
            </select>
            {errors.durationEstimate && (
              <p className="text-red-600 text-sm mt-1">{errors.durationEstimate.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Service Type <span className="text-red-500">*</span>
            </label>
            <select
              {...register('serviceType')}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="">Select service type...</option>
              <option value="Video Call">Video Call</option>
              <option value="Phone Call">Phone Call</option>
              <option value="In-Person">In-Person</option>
            </select>
            {errors.serviceType && (
              <p className="text-red-600 text-sm mt-1">{errors.serviceType.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Medical Specialty/Context
            </label>
            <input
              type="text"
              {...register('medicalSpecialty')}
              placeholder="e.g., Cardiology, Emergency, General"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
        </div>
      </section>

      {/* Language & Patient Section */}
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Language & Patient Information</h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Patient Language Preference <span className="text-red-500">*</span>
            </label>
            <select
              {...register('patientLanguage')}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="">Select language...</option>
              <option value="Spanish - General">Spanish - General</option>
              <option value="Spanish - Medical Terminology">Spanish - Medical Terminology</option>
              <option value="Spanish - Specific Dialect">Spanish - Specific Dialect</option>
            </select>
            {errors.patientLanguage && (
              <p className="text-red-600 text-sm mt-1">{errors.patientLanguage.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Patient Name or ID
            </label>
            <input
              type="text"
              {...register('patientNameOrId')}
              placeholder="Optional - for your records"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
        </div>
      </section>

      {/* Provider Contact Section */}
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Provider Contact Information</h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Provider Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('providerName')}
              placeholder="Your name"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            {errors.providerName && (
              <p className="text-red-600 text-sm mt-1">{errors.providerName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Organization/Facility Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('organizationName')}
              placeholder="Hospital, clinic, etc."
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            {errors.organizationName && (
              <p className="text-red-600 text-sm mt-1">{errors.organizationName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              {...register('providerEmail')}
              placeholder="your.email@organization.com"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            {errors.providerEmail && (
              <p className="text-red-600 text-sm mt-1">{errors.providerEmail.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              {...register('providerPhone')}
              placeholder="+1 (303) 555-0100"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            {errors.providerPhone && (
              <p className="text-red-600 text-sm mt-1">{errors.providerPhone.message}</p>
            )}
          </div>
        </div>
      </section>

      {/* Special Requirements Section */}
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Special Requirements</h3>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Special Instructions
          </label>
          <textarea
            {...register('specialInstructions')}
            placeholder="Any HIPAA notes, urgency level, specific terminology, etc."
            rows={4}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
          />
          {errors.specialInstructions && (
            <p className="text-red-600 text-sm mt-1">{errors.specialInstructions.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Preferred Interpreter Qualifications (Optional)
          </label>
          <div className="space-y-3">
            {QUALIFICATIONS.map((qual) => (
              <label key={qual} className="flex items-center">
                <input
                  type="checkbox"
                  value={qual}
                  {...register('preferredQualifications')}
                  className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
                />
                <span className="ml-3 text-gray-700">{qual}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Acknowledgment */}
      <section className="mb-8 p-4 bg-gray-50 rounded-lg">
        <p className="text-gray-700 text-sm mb-4">
          <strong>Standard Rate:</strong> $75/hour. Final invoice will be sent after appointment completion.
        </p>
        <label className="flex items-center">
          <input
            type="checkbox"
            {...register('costAcknowledgment')}
            className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
          />
          <span className="ml-3 text-gray-700">
            I understand and accept the $75/hour rate
          </span>
        </label>
        {errors.costAcknowledgment && (
          <p className="text-red-600 text-sm mt-2">{errors.costAcknowledgment.message}</p>
        )}
      </section>

      {/* Submit Buttons */}
      <div className="flex gap-4 justify-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold rounded-lg hover:from-teal-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </button>

        <a
          href="/"
          className="px-8 py-3 text-teal-600 font-semibold hover:text-teal-700 transition-colors"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
