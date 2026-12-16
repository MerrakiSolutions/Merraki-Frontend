import type { Metadata } from 'next';
import { BookConsultationClient } from '@/components/sections/consultation/BookConsultationClient';

export const metadata: Metadata = {
  title: 'Book a Free Call',
  description:
    'Book a free 30-minute call with a Merraki finance expert. For ecommerce and D2C brands and SaaS companies: profit, cash, fundraising and financial models.',
};

export default function BookConsultationPage() {
  return <BookConsultationClient />;
}