'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RequestInterpreterForm } from '@/components/forms/request-interpreter-form';

export default function RequestPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-6 md:px-8 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/30 to-teal-50/20" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Request a Spanish Medical{' '}
              <span className="bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent">
                Interpreter
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              Submit your request and we'll match you with a certified medical interpreter in minutes. 
              HIPAA compliant, professional, and available 24/7.
            </p>

            <p className="text-sm text-gray-500">
              ✓ HIPAA Compliant • 24/7 Availability • Professional Certified Interpreters
            </p>
          </motion.div>
        </div>

        {/* Form Section */}
        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <RequestInterpreterForm />
          </motion.div>
        </div>
      </section>
    </>
  );
}
