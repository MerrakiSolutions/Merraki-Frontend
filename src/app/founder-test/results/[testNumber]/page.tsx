import type { Metadata } from 'next';
import { FounderTestClient } from '@/components/sections/founderTest/FounderTestClient';

export const metadata: Metadata = {
  title: 'Your Founder Test Results',
  description: 'Discover your founder financial personality type. Free 5-minute assessment.',
  robots: { index: true, follow: true },
};

export default function FounderTestPage() {
  return <FounderTestClient />;
}