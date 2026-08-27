import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Request an Interpreter - Catena Language Solutions',
  description: 'Submit a request for certified Spanish medical interpretation services. HIPAA compliant, 24/7 availability.',
};

export default function RequestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
